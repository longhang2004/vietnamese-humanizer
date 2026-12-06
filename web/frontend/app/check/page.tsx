import type { Metadata } from "next";
import { CapabilityProvider } from "../../components/CapabilityNav";
import { Checker } from "../../components/Checker";

export const metadata: Metadata = {
  title: "Soát văn phong tiếng Việt",
  description:
    "Dán đoạn tiếng Việt vào để rà lỗi chính tả, câu dịch sát và mấy khuôn văn AI hay gặp. Sửa hay giữ nguyên là tùy bạn.",
  alternates: { canonical: "/check" },
};

export default function CheckPage() {
  return (
    <CapabilityProvider>
      <Checker />
    </CapabilityProvider>
  );
}
