import network.awai.drive.DriveFiles;
import java.io.*;import java.nio.file.*;import java.security.*;import java.util.*;
/** AWAI-4117 host fixture: phase "save" writes three synthetic objects through the
 *  Android local-tier adapter and then waits to be SIGKILLed; phase "read" is a fresh
 *  JVM that reopens the same root and checks bytes + SHA-256. Synthetic data only. */
public class RestartReadback{
 static byte[] gen(String kind){
  switch(kind){
   case "conversation":return ("{\"schema\":\"awai.fixture.conversation.v0\",\"turns\":[{\"role\":\"user\",\"text\":\"合成テスト: こんにちは\"},{\"role\":\"assistant\",\"text\":\"synthetic reply 4117\"}]}\n").getBytes(java.nio.charset.StandardCharsets.UTF_8);
   case "image":{byte[] b=new byte[48*1024+17];new Random(4117).nextBytes(b);byte[] sig={(byte)0x89,'P','N','G',13,10,26,10};System.arraycopy(sig,0,b,0,8);return b;}
   case "video":{byte[] b=new byte[3*1024*1024+29];new Random(4118).nextBytes(b);byte[] ftyp={0,0,0,0x18,'f','t','y','p','i','s','o','m'};System.arraycopy(ftyp,0,b,0,ftyp.length);return b;}
  }throw new IllegalArgumentException(kind);}
 static final String[][] ITEMS={{"conversation","conversation-4117.json"},{"image","image-4117.png"},{"video","video-4117.mp4"}};
 static String hex(byte[] d){StringBuilder h=new StringBuilder();for(byte x:d)h.append(String.format("%02x",x&255));return h.toString();}
 static String sha(byte[] b)throws Exception{return hex(MessageDigest.getInstance("SHA-256").digest(b));}
 public static void main(String[] a)throws Exception{
  Path base=Path.of(a[1]);DriveFiles d=new DriveFiles(base.resolve("drive-local-v1").toFile());
  if(a[0].equals("save")){
   d.mkdir("","owner-synthetic-user");StringBuilder m=new StringBuilder();
   for(String[] it:ITEMS){byte[] b=gen(it[0]);String h=d.copy("owner-synthetic-user",it[1],new ByteArrayInputStream(b),b.length);
    if(!h.equals(sha(b)))throw new AssertionError("save digest "+it[0]);m.append(it[1]).append(' ').append(b.length).append(' ').append(h).append('\n');}
   Files.writeString(base.resolve("expected-java.txt"),m);System.out.print(m);
   Files.writeString(base.resolve("java-saved.flag"),"ok\n");System.out.println("SAVED pid="+ProcessHandle.current().pid()+" waiting for SIGKILL");System.out.flush();
   Thread.sleep(600_000);System.exit(3);
  }
  int pass=0;
  List<String> names=new ArrayList<>();for(File f:d.list("owner-synthetic-user"))names.add(f.getName());Collections.sort(names);
  List<String> want=new ArrayList<>();for(String[] it:ITEMS)want.add(it[1]);Collections.sort(want);
  if(!names.equals(want))throw new AssertionError("listing "+names);pass++;
  List<String> rec=Files.readAllLines(base.resolve("expected-java.txt"));
  for(int i=0;i<ITEMS.length;i++){String[] it=ITEMS[i];byte[] got=Files.readAllBytes(d.resolve("owner-synthetic-user/"+it[1]).toPath());byte[] src=gen(it[0]);
   String[] r=rec.get(i).split(" ");
   if(!Arrays.equals(got,src))throw new AssertionError("bytes "+it[0]);pass++;
   if(!sha(got).equals(r[2])||got.length!=Long.parseLong(r[1]))throw new AssertionError("sha "+it[0]);pass++;
   System.out.println("READ "+it[1]+" bytes="+got.length+" sha256="+sha(got)+" match=byte+sha");}
  System.out.println("JAVA READBACK PASS "+pass+"/7");
 }
}
