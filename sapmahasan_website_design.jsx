export default function SapMahasanWebsite() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {/* Hero Section */}
      <section className="bg-black text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">บริษัท ทรัพย์มหาศาล การโยธา 789 จำกัด</h1>
        <p className="text-lg md:text-xl mb-6">ผู้เชี่ยวชาญงานถนน ตีเส้นจราจร และปรับพื้นเทยางมะตอย</p>
        <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-2xl shadow-lg">
          ติดต่อเรา
        </button>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center">เกี่ยวกับเรา</h2>
        <p className="text-center max-w-3xl mx-auto">
          บริษัท ทรัพย์มหาศาล การโยธา 789 จำกัด ให้บริการงานก่อสร้างถนน
          งานตีเส้นจราจร ปรับพื้น และเทยางมะตอย ด้วยทีมงานมืออาชีพ
          เครื่องจักรทันสมัย และมาตรฐานความปลอดภัยสูงสุด
        </p>
      </section>

      {/* Services Section */}
      <section className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">บริการของเรา</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-gray-100 p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-3">งานตีเส้นจราจร</h3>
            <p>ตีเส้นถนน ลานจอดรถ และพื้นที่โรงงาน ตามมาตรฐานกรมทางหลวง</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-3">งานเทยางมะตอย</h3>
            <p>ปูผิวถนนใหม่ ซ่อมแซมผิวถนน และปรับปรุงพื้นผิวให้เรียบแข็งแรง</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-3">งานปรับพื้น</h3>
            <p>ปรับเกรดพื้นดิน บดอัด และเตรียมพื้นที่ก่อนการก่อสร้าง</p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">ผลงานของเรา</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gray-300 h-48 rounded-2xl"></div>
          <div className="bg-gray-300 h-48 rounded-2xl"></div>
          <div className="bg-gray-300 h-48 rounded-2xl"></div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">รีวิวจากลูกค้า</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-gray-100 p-6 rounded-2xl shadow">
            <p>"งานเรียบร้อย ตรงเวลา ทีมงานมืออาชีพมากครับ"</p>
            <span className="block mt-4 font-semibold">- ลูกค้าโครงการเอกชน</span>
          </div>
          <div className="bg-gray-100 p-6 rounded-2xl shadow">
            <p>"คุณภาพงานดีมาก ถนนเรียบสวย ได้มาตรฐาน"</p>
            <span className="block mt-4 font-semibold">- ผู้รับเหมา</span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-black text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">ติดต่อเรา</h2>
        <p>โทร: 08X-XXX-XXXX</p>
        <p>อีเมล: contact@sapmahasan789.com</p>
        <p>Line: @sapmahasan789</p>
        <p className="mt-6 text-sm text-gray-400">© 2026 บริษัท ทรัพย์มหาศาล การโยธา 789 จำกัด</p>
      </section>
    </div>
  );
}
