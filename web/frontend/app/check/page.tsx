import type { Metadata } from "next";
import { CapabilityProvider } from "../../components/CapabilityNav";
import { Checker } from "../../components/Checker";

export const metadata: Metadata = {
  title: "Soát văn phong tiếng Việt",
  description:
    "Bắt lỗi ngữ pháp, câu dịch sáo, xưng hô loạn và văn mẫu AI trong tiếng Việt. Chỉ rõ chỗ nào có mùi, quyết định sửa hay không là ở bạn.",
  alternates: { canonical: "/check" },
};

export default function CheckPage() {
  return (
    <CapabilityProvider>
      <Checker />
    </CapabilityProvider>
  );
}
