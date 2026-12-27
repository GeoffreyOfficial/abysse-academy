package com.geoffreyofficial.abysseacademy;

import android.app.Activity;
import android.content.Intent;
import android.content.IntentSender;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.os.Build;
import android.net.Uri;
import android.os.SystemClock;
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
import com.google.android.gms.auth.GoogleAuthUtil;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.List;

/* Autorisation Google Drive directe (2.46.1) : demande seulement le droit drive.file à Google Play Services,
   sans passer par la connexion « Credential Manager » (qui renvoyait « [16] Account reauth failed »).
   Ne demande ni identifiant client web ni jeton d'identité : seul le client OAuth Android (package + SHA-1) compte. */
@CapacitorPlugin(name = "DriveAuth")
public class DriveAuthPlugin extends Plugin {
    static final int REQ = 583899000;
    private static PluginCall pending, pendingWeb;
    private static Uri lateWeb;
    private static long launchedAt;
    private static String expected;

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
                        pending = call; launchedAt = SystemClock.elapsedRealtime();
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
        if (resultCode != Activity.RESULT_OK || data == null) { call.reject("Fenêtre Google fermée ou refusée (code " + resultCode + ", après " + (SystemClock.elapsedRealtime() - launchedAt) + " ms)", "CANCELLED"); return; }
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

    /* Voie de secours : page d'autorisation dans le navigateur, qui revient par com.geoffreyofficial.abysseacademy://oauth. */
    @PluginMethod
    public void authorizeWeb(PluginCall call) {
        String url = call.getString("url");
        if (url == null || !url.startsWith("https://")) { call.reject("Adresse invalide"); return; }
        pendingWeb = call;
        expected = Uri.parse(url).getQueryParameter("state");
        try {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(i);
        } catch (Exception e) {
            pendingWeb = null; call.reject("Navigateur introuvable : " + e.getMessage());
        }
    }

    @Override
    protected void handleOnNewIntent(Intent intent) {
        super.handleOnNewIntent(intent);
        Uri d = oauthUri(intent);
        if (d == null) return;
        /* Lien de retour qui ne porte pas le numéro de NOTRE demande (autre page web ou appli) : ignoré. */
        if (pendingWeb != null && expected != null && !expected.equals(d.getQueryParameter("state"))) return;
        PluginCall call = pendingWeb; pendingWeb = null;
        if (call == null) { lateWeb = d; return; }
        String err = d.getQueryParameter("error"), tok = d.getQueryParameter("token");
        if (tok == null || tok.isEmpty()) { call.reject("Page Drive : " + (err == null ? "aucun jeton" : err), "WEB"); return; }
        JSObject o = new JSObject();
        o.put("accessToken", tok);
        o.put("expiresIn", d.getQueryParameter("exp"));
        call.resolve(o);
    }

    private static Uri oauthUri(Intent intent) {
        Uri d = intent == null ? null : intent.getData();
        return d != null && "com.geoffreyofficial.abysseacademy".equals(d.getScheme()) && "oauth".equals(d.getHost()) ? d : null;
    }

    /* Android peut fermer l'appli pendant que le navigateur est ouvert : elle redémarre alors avec le lien de retour.
       On garde ce jeton (sauf relance depuis les applis récentes, qui rejoue un vieux lien) et l'appli le prend au démarrage. */
    @Override
    public void load() {
        Activity act = getActivity();
        Intent i = act == null ? null : act.getIntent();
        Uri d = oauthUri(i);
        if (d == null) return;
        if ((i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) == 0) lateWeb = d;
        i.setData(null);
    }

    @PluginMethod
    public void takeWeb(PluginCall call) {
        Uri d = lateWeb; lateWeb = null;
        JSObject o = new JSObject();
        String tok = d == null ? null : d.getQueryParameter("token");
        if (tok != null && !tok.isEmpty()) { o.put("accessToken", tok); o.put("expiresIn", d.getQueryParameter("exp")); o.put("state", d.getQueryParameter("state")); }
        call.resolve(o);
    }

    /* Jeton refusé par le Drive : Google Play Services en garde une copie, on la retire pour en obtenir un neuf. */
    @PluginMethod
    public void clearToken(PluginCall call) {
        final String token = call.getString("token", "");
        new Thread(() -> {
            try { GoogleAuthUtil.clearToken(getContext(), token); call.resolve(); }
            catch (Exception e) { call.reject(String.valueOf(e.getMessage()), "CLEAR"); }
        }).start();
    }

    /* Nom de paquet et empreinte SHA-1 de la signature réellement installée : exactement ce que Google Cloud demande. */
    @PluginMethod
    public void info(PluginCall call) {
        try {
            PackageManager pm = getContext().getPackageManager();
            String pkg = getContext().getPackageName();
            Signature[] sig;
            if (Build.VERSION.SDK_INT >= 28) {
                PackageInfo p = pm.getPackageInfo(pkg, PackageManager.GET_SIGNING_CERTIFICATES);
                sig = p.signingInfo == null ? null : p.signingInfo.getApkContentsSigners();
            } else {
                sig = pm.getPackageInfo(pkg, PackageManager.GET_SIGNATURES).signatures;
            }
            StringBuilder sha = new StringBuilder();
            if (sig != null && sig.length > 0) {
                for (byte b : MessageDigest.getInstance("SHA-1").digest(sig[0].toByteArray())) {
                    if (sha.length() > 0) sha.append(':');
                    sha.append(String.format("%02X", b & 0xff));
                }
            }
            JSObject o = new JSObject();
            o.put("package", pkg);
            o.put("sha1", sha.toString());
            call.resolve(o);
        } catch (Exception e) {
            call.reject(String.valueOf(e.getMessage()), "INFO");
        }
    }
}
