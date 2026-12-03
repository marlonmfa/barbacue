import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/admin-auth";
import { loadFinanceiro } from "@/lib/financeiro/queries";
import { FinanceiroView } from "./FinanceiroView";

export const dynamic = "force-dynamic";
export const metadata = { title: "DRE e fluxo de caixa" };

export default async function FinanceiroPage() {
  const session = await requireStaff().catch(() => null);
  if (!session) redirect("/admin/login");
  if (session.role !== "admin") redirect("/admin");
  const report = await loadFinanceiro().catch((error) => {
    console.error("[financeiro] leitura falhou", error);
    return null;
  });
  if (!report)
    return (
      <main style={{ padding: 32, color: "#f3f1eb" }}>
        <h1>DRE e fluxo de caixa</h1>
        <p>Não foi possível ler pedidos e lançamentos. Verifique a conexão com o banco e tente de novo.</p>
      </main>
    );
  return <FinanceiroView {...report} />;
}
