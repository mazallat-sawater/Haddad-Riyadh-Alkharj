import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a1628]">
      <div className="text-center px-4">
        <h1 className="mb-4 text-6xl font-black text-[#f97316]">404</h1>
        <p className="mb-4 text-xl text-white/90">الصفحة غير موجودة</p>
        <Link to="/" className="underline hover:opacity-80 text-[#f97316] font-bold">
          العودة للرئيسية — مظلات وسواتر الرياض
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
