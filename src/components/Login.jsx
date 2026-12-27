export default function Login() {
    return (
        <form className="login-form">
        <input
        type="email"
        name="email"
        placeholder="Email" />

        <input
        type="password"
        name="password"
        placeholder="Password" />

        <label>
        <input type="checkbox" name="terms" />
         Şartları kabul ediyorum
        </label>
        
        <button type="submit">Login</button>
    </form>
    )
}
    