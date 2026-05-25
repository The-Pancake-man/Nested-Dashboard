import { useLocation, useNavigate } from "react-router";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();


  // TODO: 取得原本想前往的路徑，預設是 /dashboard
  const from = location.state?.from?.pathname || "/dashboard";

  function handleLogin() {
    // TODO: 存入 demo-token
    localStorage.setItem("token", "demo-token");
    // TODO: 導回 from
    navigate(from, { replace: true });
  }

  return (
    <section className="card">
      <h1>登入</h1>
      <p>按下登入後會回到原本想進入的頁面。</p>
      <button type="button" onClick={handleLogin}>
        登入
      </button>
    </section>
  );
}