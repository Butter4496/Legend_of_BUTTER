// Build one universal, offline APK from the same G game as the private web
// launcher. No Gradle project, network downloads or signing keys in source.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const {build}=require('../worldtree-offline/build.cjs');

async function main(){
 const {ANDROID_HOME,BUTTER_SIGNING_DIR,ANDROID_BUILD_TOOLS='36.0.0'}=process.env;
 const output=process.argv[2],revision=Number(process.argv[3]??1);
 if(!output?.endsWith('.apk')||!Number.isInteger(revision)||revision<1||revision>99)
  throw Error('Usage: node tools/worldtree-android/build.cjs OUTPUT.apk [1-99]');
 if(!ANDROID_HOME||!BUTTER_SIGNING_DIR)throw Error('Set ANDROID_HOME and BUTTER_SIGNING_DIR');
 const key=path.resolve(BUTTER_SIGNING_DIR,'butter.p12'),pw=path.resolve(BUTTER_SIGNING_DIR,'.pw');
 for(const file of [key,pw])fs.accessSync(file,fs.constants.R_OK);
 const tools=path.resolve(ANDROID_HOME,'build-tools',ANDROID_BUILD_TOOLS);
 const platform=path.resolve(ANDROID_HOME,'platforms/android-36/android.jar');
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'butter-apk-'));
 const run=(cmd,...args)=>execFileSync(cmd,args,{cwd:tmp,stdio:'inherit'});
 const sdk=(tool,...args)=>run(path.join(tools,tool),...args);
 try{
  const {release,icon}=await build([path.join(tmp,'assets')],fs.readFileSync(path.join(__dirname,'device.js'),'utf8'));
  const code=String(Number(release)*100+revision),version=release+'.'+revision;
  fs.cpSync(path.join(__dirname,'res'),path.join(tmp,'res'),{recursive:true});
  for(const name of ['res/drawable-nodpi','classes','dex'])fs.mkdirSync(path.join(tmp,name));
  fs.writeFileSync(path.join(tmp,'res/drawable-nodpi/idle.png'),icon);
  sdk('aapt2','compile','--dir','res','-o','resources.zip');
  sdk('aapt2','link','-o','base.apk','-I',platform,'--manifest',path.join(__dirname,'AndroidManifest.xml'),
   '--version-code',code,'--version-name',version,'--min-sdk-version','26','--target-sdk-version','35',
   '-A','assets','-0','webp','-0','png','-0','woff2','resources.zip');
  run('java','-m','jdk.compiler/com.sun.tools.javac.Main','-encoding','UTF-8','-source','8','-target','8',
   '-Xlint:-options','-bootclasspath',platform+path.delimiter+path.join(tools,'core-lambda-stubs.jar'),
   '-d','classes',path.join(__dirname,'MainActivity.java'),path.join(__dirname,'PortableGame.java'));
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
