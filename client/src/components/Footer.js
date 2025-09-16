import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-blue-300 text-white py-8 mt-8">
      <div className="w-[75%] items-center justify-between container mx-auto px-6">
        <div className="  grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-black text-2xl font-bold">Về ThueTro24h</h3>
            <p className="mt-2 text-black">
            Website cung cấp dịch vụ cho thuê phòng trọ uy tín, giúp người thuê dễ dàng tìm kiếm chỗ ở phù hợp với nhu cầu, đồng thời hỗ trợ chủ trọ đăng tin nhanh chóng, tiếp cận hàng ngàn khách hàng tiềm năng mỗi ngày.
            </p>
          </div>

          <div>
            <h3 className="text-black text-2xl font-bold">Điều hướng</h3>
            <ul className="text-black space-y-2">
              <li>
                <Link to="/" className="hover:text-white">Trang chủ</Link>
              </li>
              <li>
                <Link to="/phong-tro" className="hover:text-white">Phòng trọ</Link>
              </li>
              <li>
                <Link to="/lien-he" className="hover:text-white">Liên hệ</Link>
              </li>
              <li>
                <Link to="/ve-chung-toi" className="hover:text-white">Về chúng tôi</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-black text-2xl font-bold">Liên hệ</h3>
            <p className="text-black">📍 Địa chỉ: 123 Đường Hoàng Quốc Việt, Cầu Giấy, Hà Nội</p>
            <p className="text-black">📞 Hotline: 0123 456 789</p>
            <p className="text-black">📧 Email: support@ThueTro24h.com</p>
          </div>
        </div>

        <div className="text-center mt-6 border-t border-gray-600 pt-4 text-black">
          © {new Date().getFullYear()} ThueTro24h. Mọi quyền được bảo lưu.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
