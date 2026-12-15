/* Penyimpanan demo berbasis localStorage. Tidak menggantikan backend/database produksi. */
(function(){
  const KEY='labschedule_demo_v1';
  const initial={
    rooms:[
      {id:'r1',name:'Laboratorium Komputer',category:'Komputer',capacity:30,description:'Ruang praktikum komputer dan pengembangan aplikasi.'},
      {id:'r2',name:'Laboratorium Jaringan',category:'Jaringan',capacity:24,description:'Ruang praktik jaringan komputer dan konfigurasi perangkat.'},
      {id:'r3',name:'Laboratorium Elektronika',category:'Elektronika',capacity:20,description:'Ruang kegiatan praktik dasar elektronika dan pengukuran.'}
    ],
    bookings:[],
    posts:[{id:'p1',title:'Selamat datang di LabSchedule',category:'Informasi',body:'Gunakan sistem ini untuk melihat informasi ruang dan mengajukan jadwal penggunaan laboratorium.',date:new Date().toISOString().slice(0,10)}]
  };
  function read(){try{const raw=localStorage.getItem(KEY);if(!raw)return structuredClone(initial);const parsed=JSON.parse(raw);return {...structuredClone(initial),...parsed};}catch(e){return structuredClone(initial);}}
  function write(data){localStorage.setItem(KEY,JSON.stringify(data));}
  window.LabStore={
    get:read,
    save(data){write(data);},
    reset(){write(structuredClone(initial));},
    id(){return 'id-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);}
  };
})();