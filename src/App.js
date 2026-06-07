import { useState } from "react";

function App() {
  const [screen, setScreen] = useState("home");
  const [goal, setGoal] = useState("");

  return (
    <div style={{direction:"rtl", fontFamily:"Arial", backgroundColor:"#0f0f1a", minHeight:"100vh", color:"white"}}>
      
      {screen === "home" && (
        <div style={{textAlign:"center", padding:"40px 20px"}}>
          <h1 style={{fontSize:"2.5em", color:"#00ff88"}}>💪 مدرّبي</h1>
          <p style={{color:"#aaa", fontSize:"1.2em"}}>مدربك الشخصي بالذكاء الاصطناعي</p>
          <div style={{background:"#1a1a2e", borderRadius:"15px", padding:"20px", margin:"20px auto", maxWidth:"400px"}}>
            <p style={{color:"#ffcc00"}}>🎁 أول 50 مشترك - شهر مجاني!</p>
          </div>
          <p style={{color:"#aaa"}}>ما هو هدفك؟</p>
          <div style={{display:"flex", flexDirection:"column", gap:"10px", maxWidth:"300px", margin:"0 auto"}}>
            {["خسارة وزن","بناء عضلات","تحسين اللياقة"].map(g => (
              <button key={g} onClick={() => {setGoal(g); setScreen("plan");}}
                style={{padding:"15px", borderRadius:"10px", border:"none", background:"#00ff88", color:"black", fontSize:"1.1em", cursor:"pointer"}}>
                {g}
              </button>
            ))}
          </div>
        </div>
      )}

      {screen === "plan" && (
        <div style={{padding:"30px 20px", maxWidth:"500px", margin:"0 auto"}}>
          <h2 style={{color:"#00ff88"}}>خطتك لـ: {goal}</h2>
          <div style={{background:"#1a1a2e", borderRadius:"15px", padding:"20px", marginBottom:"15px"}}>
            <h3>📅 الأسبوع الأول</h3>
            <p>• الإثنين: تمارين كارديو 30 دقيقة</p>
            <p>• الأربعاء: تمارين قوة الجسم</p>
            <p>• الجمعة: يوجا وتمدد</p>
          </div>
          <button onClick={() => setScreen("subscribe")}
            style={{width:"100%", padding:"15px", borderRadius:"10px", border:"none", background:"#00ff88", color:"black", fontSize:"1.1em", cursor:"pointer"}}>
            اشترك الحين 🚀
          </button>
          <button onClick={() => setScreen("home")}
            style={{width:"100%", padding:"10px", marginTop:"10px", borderRadius:"10px", border:"1px solid #444", background:"transparent", color:"white", cursor:"pointer"}}>
            رجوع
          </button>
        </div>
      )}

      {screen === "subscribe" && (
        <div style={{textAlign:"center", padding:"40px 20px"}}>
          <h2 style={{color:"#00ff88"}}>اختر خطتك</h2>
          <div style={{background:"#1a1a2e", borderRadius:"15px", padding:"20px", margin:"15px auto", maxWidth:"350px"}}>
            <h3>شهري</h3>
            <p style={{fontSize:"2em", color:"#00ff88"}}>19 ريال</p>
            <button style={{width:"100%", padding:"12px", borderRadius:"10px", border:"none", background:"#00ff88", color:"black", cursor:"pointer"}}>
              اشترك
            </button>
          </div>
          <div style={{background:"#1a1a2e", border:"2px solid #00ff88", borderRadius:"15px", padding:"20px", margin:"15px auto", maxWidth:"350px"}}>
            <p style={{color:"#ffcc00"}}>⭐ الأفضل قيمة</p>
            <h3>سنوي</h3>
            <p style={{fontSize:"2em", color:"#00ff88"}}>149 ريال</p>
            <p style={{color:"#aaa"}}>بدل 228 ريال</p>
            <button style={{width:"100%", padding:"12px", borderRadius:"10px", border:"none", background:"#00ff88", color:"black", cursor:"pointer"}}>
              اشترك
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;