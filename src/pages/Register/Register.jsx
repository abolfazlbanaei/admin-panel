import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import LogoImg from "../../img/singup.png";
import styles from "./Register.module.css";

const schema = Yup.object().shape({
  username: Yup.string().required("نام کاربری الزامی است"),
  password: Yup.string()
    .min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد")
    .required("رمز عبور الزامی است"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "رمز عبور ها یکسان نیستند!")
    .required("تکرار رمز عبور الزامی است"),
});

function RegisterPage() {
  const navigate = useNavigate();
  const [statusMessage, setStatusMessage] = useState("");

  const handleRegister = async (values, { setSubmitting }) => {
    setStatusMessage("");

    try {
      const res = await axios.post("http://localhost:3000/auth/register", {
        username: values.username,
        password: values.password,
      });

      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      setStatusMessage("ثبت‌نام با موفقیت انجام شد ✔");
      navigate("/dashboard");
      
    } catch (error) {
      setStatusMessage(
        error.response?.data?.message || "ثبت‌نام انجام نشد، دوباره تلاش کنید!"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <div className={styles.logoContainer}>
          <img src={LogoImg} alt="logo" />
        </div>

        <h2 className={styles.title}>فرم ثبت‌نام</h2>

        <Formik
          initialValues={{ username: "", password: "", confirmPassword: "" }}
          validationSchema={schema}
          onSubmit={handleRegister}
        >
          {({ isSubmitting }) => (
            <Form className={styles.form}>
              
              {/* username */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>نام کاربری :</label>
                <Field name="username" className={styles.input} />
                <ErrorMessage
                  name="username"
                  component="div"
                  className={styles.error}
                />
              </div>

              {/* password */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>رمز عبور :</label>
                <Field type="password" name="password" className={styles.input} />
                <ErrorMessage
                  name="password"
                  component="div"
                  className={styles.error}
                />
              </div>

              {/* confirm password */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>تکرار رمز عبور :</label>
                <Field
                  type="password"
                  name="confirmPassword"
                  className={styles.input}
                />
                <ErrorMessage
                  name="confirmPassword"
                  component="div"
                  className={styles.error}
                />
              </div>

              {statusMessage && (
                <div className={styles.status}>{statusMessage}</div>
              )}

              <button
                type="submit"
                className={styles.button}
                disabled={isSubmitting}
              >
                {isSubmitting ? "در حال ثبت‌نام..." : "ثبت‌نام"}
              </button>

              <p className={styles.linktext}>
                قبلاً اکانت ساختی؟{" "}
                <Link to="/login" className={styles.link}>
                  ورود به حساب
                </Link>
              </p>

            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default RegisterPage;
