// Build one universal, offline APK from the same G game as the private web
// launcher. No Gradle project, network downloads or signing keys in source.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const {build}=require('../worldtree-offline/build.cjs');

async function main(){
 const {ANDROID_HOME,BUTTER_SIGNING_DIR,ANDROID_BUILD_TOOLS='36.0.0'}=process.env;
 const test=process.argv[3]==='--device-test';
 const output=process.argv[2],revision=test?1:Number(process.argv[3]??1);
 if(!output?.endsWith('.apk')||!Number.isInteger(revision)||revision<1||revision>99)
  throw Error('Usage: node tools/worldtree-android/build.cjs OUTPUT.apk [1-99|--device-test]');
 if(!ANDROID_HOME||!BUTTER_SIGNING_DIR)throw Error('Set ANDROID_HOME and BUTTER_SIGNING_DIR');
 const key=path.resolve(BUTTER_SIGNING_DIR,'butter.p12'),pw=path.resolve(BUTTER_SIGNING_DIR,'.pw');
 for(const file of [key,pw])fs.accessSync(file,fs.constants.R_OK);
 const tools=path.resolve(ANDROID_HOME,'build-tools',ANDROID_BUILD_TOOLS);
 const platform=path.resolve(ANDROID_HOME,'platforms/android-36/android.jar');
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'butter-apk-'));
 const run=(cmd,...args)=>execFileSync(cmd,args,{cwd:tmp,stdio:'inherit'});
 const sdk=(tool,...args)=>run(path.join(tools,tool),...args);
 try{
  // Instrumentation is a second testOnly APK signed with the same key.
  // Never compile the test source or its manifest into the player.
  const src=test?path.join(__dirname,'test'):__dirname;
  const java=test?['PlayCheck.java']:['MainActivity.java','PortableGame.java'];
  const link=['aapt2','link','-o','base.apk','-I',platform,'--manifest',path.join(src,'AndroidManifest.xml'),
   '--min-sdk-version','26','--target-sdk-version','35'];
  let version='device test';
  if(!test){
   const {release,icon}=await build([path.join(tmp,'assets')],fs.readFileSync(path.join(src,'device.js'),'utf8'));
   const code=String(Number(release)*100+revision);
   version=release+'.'+revision;
   fs.cpSync(path.join(src,'res'),path.join(tmp,'res'),{recursive:true});
   fs.mkdirSync(path.join(tmp,'res/drawable-nodpi'));
   fs.writeFileSync(path.join(tmp,'res/drawable-nodpi/idle.png'),icon);
   sdk('aapt2','compile','--dir','res','-o','resources.zip');
   link.push('--version-code',code,'--version-name',version,'-A','assets','-0','webp','-0','png','-0','woff2','resources.zip');
  }
  sdk(...link);
  for(const name of ['classes','dex'])fs.mkdirSync(path.join(tmp,name));
  run('java','-m','jdk.compiler/com.sun.tools.javac.Main','-encoding','UTF-8','-source','8','-target','8',
   '-Xlint:-options','-bootclasspath',platform+path.delimiter+path.join(tools,'core-lambda-stubs.jar'),
   '-d','classes',...java.map(name=>path.join(src,name)));
  const classes=fs.readdirSync(path.join(tmp,'classes'),{recursive:true}).filter(f=>f.endsWith('.class'));
  sdk('d8','--min-api','26','--lib',platform,'--output','dex',...classes.map(f=>path.join('classes',f)));
  run('zip','-q','-j','base.apk','dex/classes.dex');
  sdk('zipalign','-f','4','base.apk','aligned.apk');
  sdk('apksigner','sign','--ks',key,'--ks-type','PKCS12','--ks-key-alias','butter-g',
   '--ks-pass','file:'+pw,'--v4-signing-enabled','false','--out','game.apk','aligned.apk');
  sdk('apksigner','verify','--verbose','game.apk');
  sdk('zipalign','-c','4','game.apk');
  const permissions=execFileSync(path.join(tools,'aapt'),['dump','permissions','game.apk'],{cwd:tmp,encoding:'utf8'});
  if(/uses-permission/.test(permissions))throw Error('Unexpected permission in APK: '+permissions);
  fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});
  fs.copyFileSync(path.join(tmp,'game.apk'),output);
  console.log('Butter G',version,output,fs.statSync(output).size,'bytes');
 }finally{
  fs.rmSync(tmp,{recursive:true,force:true});
 }
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
