package com.geoffreyofficial.abysseacademy;

import android.app.Activity;
import android.content.Intent;
import android.content.IntentSender;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.auth.api.identity.AuthorizationRequest;
import com.google.android.gms.auth.api.identity.AuthorizationResult;
import com.google.android.gms.auth.api.identity.Identity;
import com.google.android.gms.common.api.ApiException;
import com.google.android.gms.common.api.Scope;
import java.util.ArrayList;
import java.util.List;

/* Autorisation Google Drive directe (2.46.1) : demande seulement le droit drive.file à Google Play Services,
   sans passer par la connexion « Credential Manager » (qui renvoyait « [16] Account reauth failed »).
   Ne demande ni identifiant client web ni jeton d'identité : seul le client OAuth Android (package + SHA-1) compte. */
@CapacitorPlugin(name = "DriveAuth")
public class DriveAuthPlugin extends Plugin {
    static final int REQ = 583899000;
    private static PluginCall pending;

    @PluginMethod
    public void authorize(PluginCall call) {
        Activity act = getActivity();
        if (act == null) { call.reject("Pas d'activité au premier plan"); return; }
        List<Scope> scopes = new ArrayList<>();
        JSObject data = call.getData();
        org.json.JSONArray arr = data.optJSONArray("scopes");
        if (arr != null) for (int i = 0; i < arr.length(); i++) scopes.add(new Scope(arr.optString(i)));
        if (scopes.isEmpty()) { call.reject("Aucun droit demandé"); return; }
        AuthorizationRequest req = AuthorizationRequest.builder().setRequestedScopes(scopes).build();
        Identity.getAuthorizationClient(act).authorize(req)
            .addOnSuccessListener(result -> {
                if (result.hasResolution()) {
                    /* Synchro automatique : jamais de fenêtre Google surprise. */
                    if (call.getBoolean("silent", false)) { call.reject("Autorisation à redonner", "NEEDS_CONSENT"); return; }
                    try {
                        pending = call;
                        act.startIntentSenderForResult(result.getPendingIntent().getIntentSender(), REQ, null, 0, 0, 0);
                    } catch (IntentSender.SendIntentException e) {
                        pending = null;
                        call.reject("Impossible d'ouvrir la fenêtre Google : " + e.getMessage());
                    }
                } else {
                    resolveWith(call, result);
                }
            })
            .addOnFailureListener(e -> rejectWith(call, e));
    }

    /* Appelé par MainActivity.onActivityResult. */
    static void onResult(Activity act, int resultCode, Intent data) {
        PluginCall call = pending; pending = null;
        if (call == null) return;
        if (resultCode != Activity.RESULT_OK || data == null) { call.reject("Fenêtre Google fermée ou refusée (code " + resultCode + ")", "CANCELLED"); return; }
        try {
            AuthorizationResult result = Identity.getAuthorizationClient(act).getAuthorizationResultFromIntent(data);
            resolveWith(call, result);
        } catch (ApiException e) {
            rejectWith(call, e);
        }
    }

    private static void resolveWith(PluginCall call, AuthorizationResult result) {
        String token = result.getAccessToken();
        if (token == null || token.isEmpty()) { call.reject("Google n'a renvoyé aucun jeton d'accès", "NO_TOKEN"); return; }
        JSObject o = new JSObject();
        o.put("accessToken", token);
        call.resolve(o);
    }

    private static void rejectWith(PluginCall call, Exception e) {
        String code = e instanceof ApiException ? String.valueOf(((ApiException) e).getStatusCode()) : "ERR";
        call.reject(e.getClass().getSimpleName() + ": " + e.getMessage(), code, e);
    }
}
