import { useState } from 'react';

const BARBERS = ['أحمد محمد','محمود علي','كريم سامي','يوسف حسن'];
const SERVICES = [
  {name:'حلاقة شعر كاملة', price:150},
  {name:'تشكيل لحية', price:80},
  {name:'حلاقة + لحية', price:200},
  {name:'قص شعر أطفال', price:100},
  {name:'مساج رأس', price:120},
  {name:'صبغة شعر', price:350},
];

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [invoices, setInvoices] = useState([]);
  const [advances, setAdvances] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [barbers, setBarbers] = useState(
    BARBERS.map(name => ({name, cuts:0, revenue:0}))
  );
  const [notif, setNotif] = useState('');

  const [client, setClient] = useState('');
  const [phone, setPhone] = useState('');
  const [barber, setBarber] = useState(BARBERS[0]);
  const [service, setService] = useState(SERVICES[0]);
  const [price, setPrice] = useState(150);
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState('');

  const [advEmp, setAdvEmp] = useState(BARBERS[0]);
  const [advType, setAdvType] = useState('advance');
  const [advAmount, setAdvAmount] = useState('');
  const [advReason, setAdvReason] = useState('');

  const [bkClient, setBkClient] = useState('');
  const [bkPhone, setBkPhone] = useState('');
  const [bkBarber, setBkBarber] = useState(BARBERS[0]);
  const [bkTime, setBkTime] = useState('10:00');
  const [bkService, setBkService] = useState(SERVICES[0].name);

  const showNotif = (msg) => {
    setNotif(msg);
    setTimeout(() => setNotif(''), 2500);
  };

  const total = Math.max(0, price - discount);
  const totalRev = barbers.reduce((s,b) => s + b.revenue, 0);
  const totalCuts = barbers.reduce((s,b) => s + b.cuts, 0);

  function createInvoice() {
    if (!client) { showNotif('⚠ أدخل اسم العميل'); return; }
    const num = 1000 + invoices.length + 1;
    setInvoices(prev => [...prev, {num, client, phone, barber, service: service.name, amount: total, discount}]);
    setBarbers(prev => prev.map(b => b.name === barber ? {...b, revenue: b.revenue + total, cuts: b.cuts + 1} : b));
    setClient(''); setPhone(''); setDiscount(0); setNotes('');
    showNotif('✓ تم إصدار الفاتورة #' + num);
  }

  function addAdvance() {
    if (!advAmount) { showNotif('⚠ أدخل المبلغ'); return; }
    setAdvances(prev => [...prev, {emp: advEmp, type: advType, amount: Number(advAmount), reason: advReason, date: new Date().toLocaleDateString('ar-EG')}]);
    setAdvAmount(''); setAdvReason('');
    showNotif(advType === 'advance' ? '✓ تم تسجيل السلفة' : '✓ تم تسجيل الخصم');
  }

  function addBooking() {
    if (!bkClient) { showNotif('⚠ أدخل اسم العميل'); return; }
    setBookings(prev => [...prev, {client: bkClient, phone: bkPhone, barber: bkBarber, time: bkTime, service: bkService, status: 'confirmed'}].sort((a,b) => a.time.localeCompare(b.time)));
    setBkClient(''); setBkPhone('');
    showNotif('✓ تم الحجز لـ ' + bkClient);
  }

  const s = {
    app: {display:'flex', height:'100vh', fontFamily:'Segoe UI, Tahoma, sans-serif', background:'#1A1A2E', color:'#ECF0F1', direction:'rtl'},
    sidebar: {width:220, background:'#16213E', borderLeft:'1px solid rgba(201,168,76,0.25)', display:'flex', flexDirection:'column'},
    logo: {padding:'24px 16px', borderBottom:'1px solid rgba(201,168,76,0.25)', textAlign:'center'},
    logoTitle: {color:'#C9A84C', fontSize:18, fontWeight:700},
    logoSub: {color:'#95A5A6', fontSize:11, marginTop:4},
    nav: (active) => ({display:'flex', alignItems:'center', gap:12, padding:'14px 18px', cursor:'pointer', color: active ? '#C9A84C' : '#95A5A6', background: active ? 'rgba(201,168,76,0.1)' : 'transparent', borderRight: active ? '3px solid #C9A84C' : '3px solid transparent', fontSize:13, borderBottom:'1px solid rgba(255,255,255,0.04)'}),
    main: {flex:1, overflowY:'auto'},
    topbar: {background:'#16213E', padding:'14px 28px', borderBottom:'1px solid rgba(201,168,76,0.25)', display:'flex', alignItems:'center', justifyContent:'space-between', position:'sticky', top:0, zIndex:10},
    topbarTitle: {color:'#C9A84C', fontSize:16, fontWeight:600},
    content: {padding:24},
    statsGrid: {display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:24},
    statCard: {background:'#16213E', border:'1px solid rgba(201,168,76,0.25)', borderRadius:12, padding:18},
    statLabel: {color:'#95A5A6', fontSize:11, marginBottom:8},
    statVal: {color:'#C9A84C', fontSize:24, fontWeight:700},
    grid2: {display:'grid', gridTemplateColumns:'1fr 1fr', gap:20},
    panel: {background:'#16213E', border:'1px solid rgba(201,168,76,0.25)', borderRadius:12, padding:20, marginBottom:20},
    sectionTitle: {color:'#C9A84C', fontSize:13, fontWeight:600, marginBottom:14, paddingBottom:8, borderBottom:'1px solid rgba(201,168,76,0.25)'},
    input: {background:'rgba(255,255,255,0.06)', border:'1px solid rgba(201,168,76,0.25)', color:'#ECF0F1', padding:'9px 12px', borderRadius:8, fontSize:13, width:'100%', marginBottom:12, outline:'none'},
    select: {background:'#1A1A2E', border:'1px solid rgba(201,168,76,0.25)', color:'#ECF0F1', padding:'9px 12px', borderRadius:8, fontSize:13, width:'100%', marginBottom:12},
    label: {color:'#95A5A6', fontSize:12, marginBottom:4, display:'block'},
    btnGold: {background:'#C9A84C', color:'#1A1A2E', border:'none', padding:'10px 22px', borderRadius:8, cursor:'pointer', fontWeight:700, fontSize:13},
    totalBar: {display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 18px', background:'rgba(201,168,76,0.08)', borderRadius:10, border:'1px solid rgba(201,168,76,0.25)', marginTop:16, marginBottom:16},
    table: {width:'100%', borderCollapse:'collapse'},
    th: {background:'rgba(201,168,76,0.1)', color:'#C9A84C', padding:'12px 16px', textAlign:'right', fontSize:12},
    td: {padding:'11px 16px', borderBottom:'1px solid rgba(255,255,255,0.04)', fontSize:13},
    badgeGreen: {background:'rgba(46,204,113,0.15)', color:'#2ECC71', padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:600},
    badgeGold: {background:'rgba(201,168,76,0.15)', color:'#C9A84C', padding:'3px 10px', borderRadius:20, fontSize:11},
    badgeRed: {background:'rgba(231,76,60,0.15)', color:'#E74C3C', padding:'3px 10px', borderRadius:20, fontSize:11},
    barbersGrid: {display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:24},
    barberCard: {background:'#16213E', border:'1px solid rgba(201,168,76,0.25)', borderRadius:12, padding:18, textAlign:'center'},
    avatar: {width:52, height:52, borderRadius:'50%', background:'rgba(201,168,76,0.12)', border:'2px solid #C9A84C', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 12px', fontSize:20, color:'#C9A84C', fontWeight:700},
  };

  const pages = {dashboard:'لوحة التحكم', invoice:'إصدار فاتورة', reports:'التقارير', advances:'السلف والخصومات', bookings:'الحجوزات'};

  return (
    <div style={s.app}>
      {notif && <div style={{position:'fixed',top:24,left:'50%',transform:'translateX(-50%)',background:'#2ECC71',color:'#fff',padding:'12px 28px',borderRadius:24,fontSize:13,fontWeight:600,zIndex:9999}}>{notif}</div>}
      <div style={s.sidebar}>
        <div style={s.logo}>
          <div style={{fontSize:32,marginBottom:6}}>✂</div>
          <div style={s.logoTitle}>BarberPro</div>
          <div style={s.logoSub}>نظام إدارة الصالون</div>
        </div>
        {Object.entries(pages).map(([id, label]) => (
          <div key={id} style={s.nav(page===id)} onClick={() => setPage(id)}>{label}</div>
        ))}
        <div style={{marginTop:'auto', padding:16, borderTop:'1px solid rgba(201,168,76,0.25)', color:'#95A5A6', fontSize:11, textAlign:'center'}}>BarberPro v2.0</div>
      </div>
      <div style={s.main}>
        <div style={s.topbar}>
          <span style={s.topbarTitle}>✂ {pages[page]}</span>
          <span style={{background:'rgba(201,168,76,0.1)',color:'#C9A84C',padding:'5px 14px',borderRadius:20,fontSize:12}}>{new Date().toLocaleDateString('ar-EG',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</span>
        </div>
        <div style={s.content}>
          {page === 'dashboard' && <>
            <div style={s.statsGrid}>
              {[['إيرادات اليوم', totalRev+' ج'],['إيرادات الشهر', (totalRev*30)+' ج'],['عدد الحلاقين', barbers.length],['خدمات اليوم', totalCuts]].map(([label,val]) => (
                <div key={label} style={s.statCard}><div style={s.statLabel}>{label}</div><div style={s.statVal}>{val}</div></div>
              ))}
            </div>
            <div style={s.sectionTitle}>أداء الحلاقين</div>
            <div style={s.barbersGrid}>
              {barbers.map(b => (
                <div key={b.name} style={s.barberCard}>
                  <div style={s.avatar}>{b.name[0]}</div>
                  <div style={{fontSize:13,fontWeight:600,marginBottom:6}}>{b.name}</div>
                  <div style={{color:'#2ECC71',fontWeight:700,fontSize:17}}>{b.revenue} ج</div>
                  <div style={{color:'#95A5A6',fontSize:11}}>{b.cuts} خدمة</div>
                </div>
              ))}
            </div>
            <div style={s.sectionTitle}>آخر الفواتير</div>
            <div style={{background:'#16213E',border:'1px solid rgba(201,168,76,0.25)',borderRadius:12,overflow:'hidden'}}>
              <table style={s.table}>
                <thead><tr><th style={s.th}>رقم</th><th style={s.th}>العميل</th><th style={s.th}>الحلاق</th><th style={s.th}>الخدمة</th><th style={s.th}>المبلغ</th><th style={s.th}>الحالة</th></tr></thead>
                <tbody>{invoices.slice(-6).reverse().map(inv => (
                  <tr key={inv.num}><td style={s.td}><b style={{color:'#C9A84C'}}>#{inv.num}</b></td><td style={s.td}>{inv.client}</td><td style={s.td}>{inv.barber}</td><td style={s.td}>{inv.service}</td><td style={{...s.td,color:'#2ECC71',fontWeight:600}}>{inv.amount} ج</td><td style={s.td}><span style={s.badgeGreen}>مدفوعة</span></td></tr>
                ))}</tbody>
              </table>
            </div>
          </>}
          {page === 'invoice' && <div style={s.grid2}>
            <div style={s.panel}>
              <div style={s.sectionTitle}>بيانات الفاتورة</div>
              <label style={s.label}>اسم العميل</label>
              <input style={s.input} value={client} onChange={e=>setClient(e.target.value)} placeholder="أدخل اسم العميل" />
              <label style={s.label}>رقم الهاتف</label>
              <input style={s.input} value={phone} onChange={e=>setPhone(e.target.value)} placeholder="اختياري" />
              <label style={s.label}>الحلاق</label>
              <select style={s.select} value={barber} onChange={e=>setBarber(e.target.value)}>
                {BARBERS.map(b => <option key={b}>{b}</option>)}
              </select>
              <label style={s.label}>الخدمة</label>
              <select style={s.select} value={service.name} onChange={e=>{const sv=SERVICES.find(x=>x.name===e.target.value);setService(sv);setPrice(sv.price);}}>
                {SERVICES.map(sv => <option key={sv.name}>{sv.name}</option>)}
              </select>
              <label style={s.label}>المبلغ</label>
              <input style={s.input} type="number" value={price} onChange={e=>setPrice(Number(e.target.value))} />
              <label style={s.label}>خصم</label>
              <input style={s.input} type="number" value={discount} onChange={e=>setDiscount(Number(e.target.value))} />
              <label style={s.label}>ملاحظات</label>
              <input style={s.input} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="أي ملاحظات..." />
              <div style={s.totalBar}><span style={{color:'#95A5A6'}}>الإجمالي</span><span style={{color:'#C9A84C',fontSize:22,fontWeight:700}}>{total} ج</span></div>
              <button style={s.btnGold} onClick={createInvoice}>✓ إصدار الفاتورة</button>
            </div>
            <div style={s.panel}>
              <div style={s.sectionTitle}>معاينة الفاتورة</div>
              <div style={{textAlign:'center',borderBottom:'1px solid rgba(201,168,76,0.25)',paddingBottom:16,marginBottom:16}}>
                <div style={{fontSize:28}}>✂</div>
                <div style={{color:'#C9A84C',fontSize:18,fontWeight:700}}>صالون الأناقة الرجالي</div>
                <div style={{color:'#95A5A6',fontSize:12,marginTop:4}}>{new Date().toLocaleDateString('ar-EG')}</div>
              </div>
              {[['العميل',client||'—'],['الهاتف',phone||'—'],['الحلاق',barber],['الخدمة',service.name],['الخصم',discount>0?discount+' ج':'لا يوجد'],['ملاحظات',notes||'—']].map(([k,v])=>(
                <div key={k} style={{display:'flex',justifyContent:'space-between',padding:'7px 0',borderBottom:'1px solid rgba(255,255,255,0.05)',fontSize:13}}>
                  <span style={{color:'#95A5A6'}}>{k}</span><span>{v}</span>
                </div>
              ))}
              <div style={{display:'flex',justifyContent:'space-between',padding:'12px 0 0',fontWeight:700,color:'#C9A84C',fontSize:17}}><span>الإجمالي</span><span>{total} ج</span></div>
            </div>
          </div>}
          {page === 'reports' && <>
            <div style={s.statsGrid}>
              {[['إجمالي الإيرادات',totalRev+' ج'],['إجمالي الخدمات',totalCuts],['العمولات (30%)',Math.round(totalRev*0.3)+' ج'],['صافي الصالون',Math.round(totalRev*0.7)+' ج']].map(([label,val])=>(
                <div key={label} style={s.statCard}><div style={s.statLabel}>{label}</div><div style={s.statVal}>{val}</div></div>
              ))}
            </div>
            <div style={{background:'#16213E',border:'1px solid rgba(201,168,76,0.25)',borderRadius:12,overflow:'hidden'}}>
              <table style={s.table}>
                <thead><tr><th style={s.th}>الحلاق</th><th style={s.th}>الخدمات</th><th style={s.th}>الإيرادات</th><th style={s.th}>العمولة</th><th style={s.th}>الصافي</th></tr></thead>
                <tbody>{barbers.map(b=>{
                  const comm=Math.round(b.revenue*0.3);
                  return <tr key={b.name}><td style={s.td}><b>{b.name}</b></td><td style={s.td}>{b.cuts}</td><td style={{...s.td,color:'#2ECC71',fontWeight:600}}>{b.revenue} ج</td><td style={{...s.td,color:'#C9A84C'}}>{comm} ج</td><td style={s.td}>{b.revenue-comm} ج</td></tr>;
                })}</tbody>
              </table>
            </div>
          </>}
          {page === 'advances' && <div style={s.grid2}>
            <div>
              <div style={s.panel}>
                <div style={s.sectionTitle}>تسجيل سلفة / خصم</div>
                <label style={s.label}>الموظف</label>
                <select style={s.select} value={advEmp} onChange={e=>setAdvEmp(e.target.value)}>{BARBERS.map(b=><option key={b}>{b}</option>)}</select>
                <label style={s.label}>النوع</label>
                <select style={s.select} value={advType} onChange={e=>setAdvType(e.target.value)}>
                  <option value="advance">سلفة</option>
                  <option value="deduction">خصم</option>
                </select>
                <label style={s.label}>المبلغ</label>
                <input style={s.input} type="number" value={advAmount} onChange={e=>setAdvAmount(e.target.value)} placeholder="0" />
                <label style={s.label}>السبب</label>
                <input style={s.input} value={advReason} onChange={e=>setAdvReason(e.target.value)} placeholder="سبب السلفة أو الخصم" />
                <button style={s.btnGold} onClick={addAdvance}>✓ تسجيل</button>
              </div>
            </div>
            <div style={s.panel}>
              <div style={s.sectionTitle}>آخر العمليات</div>
              {advances.length === 0 && <p style={{color:'#95A5A6',textAlign:'center',padding:20}}>لا توجد سجلات</p>}
              {advances.slice(0,10).map((a,i)=>(
                <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 0',borderBottom:'1px solid rgba(255,255,255,0.05)'}}>
                  <div><div style={{fontWeight:500,fontSize:13}}>{a.emp}</div><div style={{color:'#95A5A6',fontSize:11}}>{a.reason} • {a.date}</div></div>
                  <div style={{textAlign:'left'}}><div style={{fontWeight:700,color:a.type==='advance'?'#E74C3C':'#C9A84C'}}>{a.amount} ج</div><span style={a.type==='advance'?s.badgeRed:s.badgeGold}>{a.type==='advance'?'سلفة':'خصم'}</span></div>
                </div>
              ))}
            </div>
          </div>}
          {page === 'bookings' && <div style={s.grid2}>
            <div style={s.panel}>
              <div style={s.sectionTitle}>حجوزات اليوم</div>
              {bookings.length===0 && <p style={{color:'#95A5A6',textAlign:'center',padding:20}}>لا توجد حجوزات</p>}
              {bookings.map((b,i)=>(
                <div key={i} style={{display:'flex',alignItems:'center',gap:12,padding:'10px 0',borderBottom:'1px solid rgba(255,255,255,0.05)'}}>
                  <div style={{color:'#C9A84C',fontWeight:700,fontSize:13,minWidth:55}}>{b.time}</div>
                  <div style={{flex:1}}><div style={{fontSize:13,fontWeight:500}}>{b.client}</div><div style={{fontSize:11,color:'#95A5A6'}}>{b.barber} • {b.service}</div></div>
                  <span style={s.badgeGreen}>مؤكد</span>
                </div>
              ))}
            </div>
            <div style={s.panel}>
              <div style={s.sectionTitle}>إضافة حجز جديد</div>
              <label style={s.label}>اسم العميل</label>
              <input style={s.input} value={bkClient} onChange={e=>setBkClient(e.target.value)} placeholder="اسم العميل" />
              <label style={s.label}>رقم الهاتف</label>
              <input style={s.input} value={bkPhone} onChange={e=>setBkPhone(e.target.value)} placeholder="اختياري" />
              <label style={s.label}>الحلاق</label>
              <select style={s.select} value={bkBarber} onChange={e=>setBkBarber(e.target.value)}>{BARBERS.map(b=><option key={b}>{b}</option>)}</select>
              <label style={s.label}>الوقت</label>
              <input style={s.input} type="time" value={bkTime} onChange={e=>setBkTime(e.target.value)} />
              <label style={s.label}>الخدمة</label>
              <select style={s.select} value={bkService} onChange={e=>setBkService(e.target.value)}>{SERVICES.map(sv=><option key={sv.name}>{sv.name}</option>)}</select>
              <button style={s.btnGold} onClick={addBooking}>✓ تأكيد الحجز</button>
            </div>
          </div>}
        </div>
      </div>
    </div>
  );
}