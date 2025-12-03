import { ErrorMessage, Field, Form, Formik } from "formik";
import LogoImg from "../../img/login.png";
import * as Yup from "yup";
import styles from "./LoginPage.module.css";
import { Link, useNavigate } from "react-router-dom";

const schema = Yup.object().shape({
  username: Yup.string().required("نام کاربری الزامی است"),
  password: Yup.string()
    .min(6, "حداقل 6 کارکتر")
    .required("رمز عبول الزامی است"),
});

function LoginPage() {
  const navigate = useNavigate();

  const handelLogin = async (values, { setSubmitting, setStatus }) => {
    setStatus("");
    try {
      const res = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({
          username: values.username,
          password: values.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus(data.message || "ورود موفق نبود دوباره تلاش کنید");
        return;
      }
      if (data.token) localStorage.setItem("token", data.token);
      if (data.user) localStorage.setItem("user", JSON.stringify(data.user));

      setStatus("ورود موفقیت امیز..! در حال انتقال");
      navigate("/dashboard");
    } catch (error) {
      setStatus("ارتباط با سرور برقرار نشد...");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <div className={styles.logoContainer}>
          <img src={LogoImg} alt="" />
        </div>
        <h2 className={styles.title}>فرم ورود</h2>

        <Formik
          initialValues={{ username: "", password: "" }}
          validationSchema={schema}
          onSubmit={handelLogin}
        >
          {({ isSubmitting, status }) => (
            <Form className={styles.form}>
              <div className={styles.inputGroup}>
                <label className={styles.lable}>نام کاربری :</label>
                <Field name="username" className={styles.input} />
                <ErrorMessage
                  name="username"
                  component="div"
                  className={styles.error}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>رمز عبور :</label>
                <Field
                  type="password"
                  name="password"
                  className={styles.input}
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className={styles.error}
                />
              </div>

              {status && <div className={styles.status}>{status}</div>}

              <button
                type="submit"
                className={styles.button}
                disabled={isSubmitting}
              >
                {isSubmitting ? "ورود ..." : "ورود به حساب کاربری"}
              </button>

              <p className={styles.linktext}>
                حساب نداری؟{" "}
                <Link to="/register" className={styles.link}>
                  ثبت نام
                </Link>
              </p>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default LoginPage;
