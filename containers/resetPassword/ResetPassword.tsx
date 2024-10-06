"use client";

import NotificationModal from "@/component/NotificationModal";
import Input from "@/component/ui/input/Input";
import useAuth from "@/hooks/useAuth";
import useForm from "@/hooks/useForm";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { Container, Header, Form, InputField, Button } from "./style";

const ResetPassword = ({ token }: { token: string | string[] | undefined }) => {
  const { resetPassword, showModal, modalErrorType, modalMessage, closeModal } =
    useAuth();
  const [email, setEmail] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [loading, setLoading] = useState(false); // Loading state

  const router = useRouter();
  const { data: session } = useSession();

  const { formData, handleChange, setFormData } = useForm(
    {
      email: email || "",
      password: "",
      confirmPassword: "",
    },
    () => {}
  );

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange(e, e.target.name);

    if (confirmPassword && e.target.value !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match");
    } else {
      setConfirmPasswordError("");
    }
  };

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);

    if (formData.password !== e.target.value) {
      setConfirmPasswordError("Passwords do not match");
    } else {
      setConfirmPasswordError("");
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true); // Set loading to true when form is submitted

    try {
      const data = {
        email,
        password: formData.password,
      };
      await resetPassword(data);
    } catch (error) {
      console.error("Error resetting password:", error);
    } finally {
      setLoading(false); // Set loading back to false after the API call is complete
    }
  };

  useEffect(() => {
    if (session && session.user) {
      router.push("/dashboard");
    }

    async function fetchData() {
      try {
        const response = await axios.get(
          `/api/auth/reset-password?token=${token}`
        );
        setEmail(response.data.email);
        setFormData((prevState) => ({ ...prevState, email: response.data.email }));
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();
  }, [token, setEmail, session, router, setFormData]);

  return (
    <Container>
      <Form onSubmit={onSubmit}>
        <Header>
          <h3>Password reset</h3>
          <p>Please enter your new password below.</p>
        </Header>

        <InputField>
          <Input
            label="New Password"
            name="password"
            type="password"
            id="id1"
            value={formData.password}
            onChange={handlePasswordChange}
            showPasswordToggle
          />
        </InputField>
        <InputField>
          <Input
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            id="id2"
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
            showPasswordToggle
            error={confirmPasswordError}
          />
        </InputField>

        <Button
          type="submit"
          value="Submit"
          disabled={
            loading || 
            !formData.password ||
            !confirmPassword || 
            confirmPasswordError !== ""
          }
        >
          {loading ? "Submitting..." : "Submit"}

         </Button>
      </Form>

      {showModal && (
        <NotificationModal
          message={modalMessage}
          errorType={modalErrorType}
          onClose={closeModal}
        />
      )}
    </Container>
  );
};

export default ResetPassword;
