"use client";

import NotificationModal from "@/component/NotificationModal";
import Input from "@/component/ui/input/Input";
import useAuth from "@/hooks/useAuth";
import useForm from "@/hooks/useForm";
import { useState } from "react";
import toast from "react-hot-toast";
import { Container, Header, Form, InputField, Button } from "./style";

const ForgotPassword = () => {
  const {
    forgotPassword,
    showModal,
    modalErrorType,
    modalMessage,
    closeModal,
  } = useAuth();

  const [loading, setLoading] = useState(false); // Loading state

  const onSubmit = async (formData: { [key: string]: string }) => {
    setLoading(true); // Set loading to true when form is submitted
    try {
      await forgotPassword(formData);
    } catch (error) {
      toast.error("An error occurred while resetting the password");
    } finally {
      setLoading(false); // Set loading back to false after the API call is complete
    }
  };

  const { formData, handleChange, handleSubmit, resetForm, errors } = useForm(
    {
      email: "", // Ensure the initial formData.email is an empty string, not undefined
    },
    onSubmit
  );

  return (
    <Container>
      <Form onSubmit={handleSubmit}>
        <Header>
          <h3>Forgot your Password</h3>
          <p>Please enter your registered email to reset your password.</p>
        </Header>

        <InputField>
          <Input
            label="Email"
            name="email"
            type="email"
            id="id"
            value={formData.email} // Real-time binding to formData
            onChange={(e) => handleChange(e, e.target.name)} // Handle changes in real-time
          />
        </InputField>

        <Button
          type="submit"
          disabled={
            loading || // Disable button if API is loading
            formData?.email.trim() === "" // Disable button if email is empty or whitespace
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

export default ForgotPassword;
