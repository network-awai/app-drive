package network.awai.hozon;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.os.Binder;
import android.os.Bundle;
import android.os.ParcelFileDescriptor;
import android.os.Process;
import java.io.File;
import java.io.FileNotFoundException;

/**
 * Export side of the package handover, enabled only in the final build of the retired
 * application ID (AWAI_PACKAGE_ROLE=legacy). Readable only by the successor package
 * signed with the same key: the manifest requires the signature-level
 * PACKAGE_HANDOVER permission, and every call re-checks the caller's package name and signer.
 */
public final class HandoverProvider extends ContentProvider {
    @Override public boolean onCreate() { return true; }

    private void authorize() {
        if (!PackageHandover.legacy()) throw new SecurityException("handover-disabled");
        String caller = getCallingPackage();
        PackageManager pm = getContext().getPackageManager();
        if (!BuildConfig.HANDOVER_SUCCESSOR.equals(caller)
            || pm.checkSignatures(Binder.getCallingUid(), Process.myUid()) != PackageManager.SIGNATURE_MATCH)
            throw new SecurityException("handover-caller-refused");
    }

    @Override public Bundle call(String method, String arg, Bundle extras) {
        authorize();
        try {
            if ("manifest".equals(method)) {
                Bundle out = new Bundle();
                out.putString("schema", PackageHandover.SCHEMA);
                out.putString("from", getContext().getPackageName());
                out.putString("files", PackageHandover.inventory(getContext()).toString());
                out.putString("extras", PackageHandover.exportExtras(getContext()).toString());
                return out;
            }
            if ("retire".equals(method)) {
                if (arg == null || !arg.matches("[a-f0-9]{64}")) throw new IllegalArgumentException("handover-invalid-digest");
                PackageHandover.markRetired(getContext(), arg);
                return new Bundle();
            }
        } catch (RuntimeException e) {
            throw e;
        } catch (Exception e) {
            throw new IllegalStateException(e.getMessage());
        }
        throw new IllegalArgumentException("unsupported-method");
    }

    @Override public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        authorize();
        if (!"r".equals(mode) || !"/file".equals(uri.getPath())) throw new FileNotFoundException("unsupported-uri");
        try {
            File file = PackageHandover.resolveListed(getContext(), uri.getQueryParameter("path"));
            return ParcelFileDescriptor.open(file, ParcelFileDescriptor.MODE_READ_ONLY);
        } catch (Exception e) {
            throw new FileNotFoundException("handover-invalid-path");
        }
    }

    @Override public Cursor query(Uri uri, String[] projection, String selection, String[] args, String sort) { throw new UnsupportedOperationException(); }
    @Override public String getType(Uri uri) { return null; }
    @Override public Uri insert(Uri uri, ContentValues values) { throw new UnsupportedOperationException(); }
    @Override public int delete(Uri uri, String where, String[] args) { throw new UnsupportedOperationException(); }
    @Override public int update(Uri uri, ContentValues values, String where, String[] args) { throw new UnsupportedOperationException(); }
}
