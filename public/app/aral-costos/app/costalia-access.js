(() => {
  'use strict';
  const API = 'https://ndazhtbhlubmibniogyw.supabase.co';
  const KEY = 'sb_publishable_Zk7HoMVuyfouDNYtr3bO_A_rbTIPgVf';
  const app = document.querySelector('.phone-container');
  const gate = document.getElementById('costalia-access');
  const form = document.getElementById('costalia-login');
  const message = document.getElementById('costalia-access-message');
  const retry = document.getElementById('costalia-retry');
  const exit = document.getElementById('costalia-exit');
  const logout = document.getElementById('costalia-logout');
  const shared = location.pathname.startsWith('/app/aral-costos/');
  const client = window.supabase?.createClient(API, KEY, {auth:{persistSession:shared,autoRefreshToken:true,detectSessionInUrl:false}});
  const password = form.elements.password;
  const toggle = document.getElementById('access-toggle-password');
  function hidePassword(){password.type='password';toggle.setAttribute('aria-label','Mostrar contraseña');toggle.setAttribute('aria-pressed','false');document.getElementById('access-eye-slash').hidden=true;}
  toggle.addEventListener('click',()=>{const show=password.type==='password';password.type=show?'text':'password';toggle.setAttribute('aria-label',show?'Ocultar contraseña':'Mostrar contraseña');toggle.setAttribute('aria-pressed',String(show));document.getElementById('access-eye-slash').hidden=!show;});
  let session = null, generation = 0, busy = false, lastCheck = 0;
  function lock(text) {
    document.documentElement.classList.remove('costalia-authorized');
    app.inert = true; gate.hidden = false; message.textContent = text;
    form.hidden = !!session; retry.hidden = !session; exit.hidden = !session;
  }
  function unlock() {
    gate.hidden = true; app.inert = false;
    document.documentElement.classList.add('costalia-authorized');
  }
  async function request(path, token, body) {
    const headers = {apikey: KEY, Accept:'application/json'};
    if(token) headers.Authorization = 'Bearer ' + token;
    if(body) headers['Content-Type'] = 'application/json';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(API + path, {method:body?'POST':'GET',headers,body:body?JSON.stringify(body):undefined,cache:'no-store',signal:controller.signal});
      if(!response.ok) { const error = new Error('Solicitud no autorizada o no disponible'); error.status = response.status; throw error; }
      return await response.json();
    } finally { clearTimeout(timer); }
  }
  function saveSession(data) { session = {access_token:data.access_token, refresh_token:data.refresh_token, expires:Date.now()+Number(data.expires_in||3600)*1000}; }
  async function check() {
    if(!session || busy) return;
    if(!navigator.onLine) { lock('Necesitas conexión a internet para verificar tu acceso.'); return; }
    const id = generation; busy = true;
    try {
      const {data: current,error: sessionError} = await client.auth.getSession();
      if(id!==generation) return;
      if(sessionError || !current.session) {session=null;lock('Tu sesión ha vencido. Inicia sesión nuevamente.');return;}
      session=current.session;
      const user = await request('/auth/v1/user',session.access_token);
      if(id!==generation) return;
      if(!user.id) throw new Error('Usuario no verificado');
      const rows = await request('/rest/v1/app_access?select=status&user_id=eq.'+encodeURIComponent(user.id)+'&app_key=eq.aral_costos',session.access_token);
      if(id!==generation) return;
      if(!navigator.onLine) { lock('Necesitas conexión a internet para verificar tu acceso.'); return; }
      if(!Array.isArray(rows)||rows.length!==1||rows[0].status!=='active') { lock('Tu acceso a Costalia no está activo. Tu información permanece guardada en este dispositivo.'); return; }
      lastCheck=Date.now(); unlock();
    } catch(e) {
      if(id!==generation) return;
      if(e.status===401) { session=null; lock('Tu sesión ha vencido. Inicia sesión nuevamente.'); }
      else lock('No pudimos verificar tu acceso. Comprueba tu conexión e inténtalo nuevamente.');
    } finally { if(id===generation) busy=false; }
  }
  form.addEventListener('submit',async e=>{
    e.preventDefault(); if(busy) return; const id=++generation; busy=true;
    const submit=form.querySelector('button[type=submit]'); submit.disabled=true; message.textContent='Verificando tu cuenta…';
    try {
      if(!client) throw new Error('No se cargó el servicio de acceso');
      const {data,error}=await client.auth.signInWithPassword({email:form.elements.email.value.trim(),password:password.value});
      if(error||!data.session) throw error||new Error('Sin sesión');
      if(id!==generation) return; session=data.session; form.reset(); hidePassword(); busy=false; lock('Verificando tu membresía…'); await check();
    } catch(e) { if(id===generation) lock('No se pudo iniciar sesión. Revisa tu correo, contraseña y conexión.'); }
    finally { if(id===generation) busy=false; submit.disabled=false; password.value=''; hidePassword(); }
  });
  async function signOut(){ generation++; session=null; busy=true; lastCheck=0; form.reset(); hidePassword(); lock('Cerrando sesión…'); try{await client?.auth.signOut({scope:'local'});} finally{busy=false;lock('Inicia sesión con tu cuenta de Studio Sareschi.');if(shared){window.top.location.href='/';}} }
  exit.addEventListener('click',signOut); logout.addEventListener('click',signOut);
  retry.addEventListener('click',check);
  window.addEventListener('offline',()=>lock('Sin conexión. Tu información sigue guardada.'));
  window.addEventListener('online',check);
  function recheck(){if(session && !document.hidden)check();}
  document.addEventListener('visibilitychange',recheck);
  window.addEventListener('pageshow',e=>{if(e.persisted)recheck();});
  setInterval(()=>{if(session)check();},60000);
  lock('Verificando tu membresía…');
  form.hidden = true;
  if(client){
    client.auth.onAuthStateChange((event)=>{if(event==='SIGNED_OUT'){generation++;session=null;busy=false;lock('Inicia sesión con tu cuenta de Studio Sareschi.');}});
    (async()=>{try{const {data,error}=await client.auth.getSession(); if(error)throw error; if(data.session){session=data.session;await check();}else lock('Inicia sesión con tu cuenta de Studio Sareschi.');}catch(e){lock('No pudimos verificar tu sesión. Inicia sesión nuevamente.');}})();
  }else lock('No se pudo cargar el servicio de acceso. Recarga la página.');
})();
