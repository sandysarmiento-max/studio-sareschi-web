const {createClient}=require('@supabase/supabase-js');
const {binding,cutting}=require('../lib/aral-calc-engine');
module.exports=async function(req,res){
 res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','application/json; charset=utf-8');
 const send=(status,data)=>{res.statusCode=status;res.end(JSON.stringify(data));};
 if(req.method!=='POST')return send(405,{error:'Método no permitido'});
 const auth=String(req.headers.authorization||'').match(/^Bearer (\S+)$/i);
 if(!auth)return send(401,{error:'Inicia sesión para calcular.'});
 try{
  const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_ANON_KEY;
  if(!url||!key)return send(503,{error:'Servicio no disponible.'});
  const client=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{headers:{Authorization:'Bearer '+auth[1]}}});
  const {data:{user},error}=await client.auth.getUser(auth[1]);
  if(error||!user)return send(401,{error:'Sesión no válida.'});
  const {data:access,error:accessError}=await client.from('app_access').select('id').eq('user_id',user.id).eq('app_key','aral_calc').eq('status','active').limit(1).maybeSingle();
  if(accessError||!access)return send(403,{error:'No tienes acceso activo a Aral Calc.'});
  let body=typeof req.body==='string'?JSON.parse(req.body):req.body;
  if(!body||JSON.stringify(body).length>20000)return send(400,{error:'Solicitud inválida.'});
  if(body.kind==='binding')return send(200,binding(body.input||{}));
  if(body.kind==='cutting')return send(200,cutting(body.input||{}));
  return send(400,{error:'Operación inválida.'});
 }catch(e){return send(400,{error:'No se pudo calcular. Revisa las medidas o intenta nuevamente.'});}
};
