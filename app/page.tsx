export default function CindyFanpage() {
  return (
    <main className="min-h-screen bg-pink-50 p-6 md:p-12 font-sans text-gray-800">
      
      {/* ส่วนหัวของเว็บ */}
      <section className="text-center mb-12 mt-6">
        <h1 className="text-4xl md:text-6xl font-bold text-pink-600 mb-3">Cindy BNK48</h1>
        <p className="text-lg md:text-xl text-gray-600">พื้นที่เล็กๆ สำหรับซัพพอร์ตและติดตามทุกก้าวของน้องซินดี้</p>
      </section>

      {/* ประวัติส่วนตัว */}
      <section className="max-w-3xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-sm mb-8 border-t-4 border-pink-400">
        <h2 className="text-2xl font-semibold mb-4 text-pink-500">Profile</h2>
        <ul className="space-y-3 text-lg">
          <li><strong>ชื่อจริง:</strong> กฤตชญา อุดมบุญดี (Kritchaya Udomboondee)</li>
          <li><strong>วันเกิด:</strong> 3 เมษายน 2009</li>
          <li><strong>รุ่น:</strong> BNK48 Generation 5</li>
          <li><strong>ฉายา / คาแรคเตอร์:</strong> น้องเล็กสุดสดใส เปี่ยมด้วยพลังบวก</li>
        </ul>
      </section>

      {/* ส่วนกิจกรรมเลือกตั้งเซ็มบัสซึ */}
      <section className="max-w-3xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-sm mb-8 border-t-4 border-purple-500">
        <h2 className="text-2xl font-semibold mb-3 text-purple-600">General Election Campaign</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          ร่วมส่งแรงใจและสนับสนุนน้องซินดี้ในการเลือกตั้งเซ็มบัสซึครั้งสำคัญนี้ เพื่อพาน้องก้าวไปสู่เป้าหมายด้วยกัน!
        </p>
        <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 mb-4">
          <p className="font-semibold text-purple-900 mb-1">🎯 เป้าหมายและช่องทางการสนับสนุน</p>
          <p className="text-gray-600 text-sm">
            ติดตามแนวทางการโหวต รายละเอียดการโดเนท หรือโปรเจกต์ซัพพอร์ตช่วงเลือกตั้งได้ที่นี่เร็วๆ นี้
          </p>
        </div>
        <button className="bg-purple-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-purple-700 transition">
          ดูรายละเอียดการโหวต
        </button>
      </section>

    </main>
  );
}