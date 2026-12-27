import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Login() {
    const [form, setForm] = useState({
        email: "",
        password: "",
        terms: false
    });

    const navigate = useNavigate();

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;
        setForm((prevForm) => ({
            ...prevForm,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    const passwordValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(form.password);
    const formValid = emailValid && passwordValid && form.terms;

    const handleSubmit = (event) => {
        event.preventDefault();
        
        if (formValid) {
            navigate("/success");
        }
    };

    return (
        <form className="login-form" onSubmit={handleSubmit}>
        <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange} />
        {form.email && !emailValid && (<p data-cy="error">Geçerli bir e-posta adresi girin.</p>)}

        <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange} />
        {form.password && !passwordValid && (<p data-cy="error">Şifre en az 8 karakter uzunluğunda olmalı ve en az bir büyük harf, bir küçük harf, bir rakam ve bir özel karakter içermelidir.</p>)}

        <label>
        <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} />
         Şartları kabul ediyorum
        </label>

        <button type="submit" disabled={!formValid}>Login</button>
    </form>
    )
}
    