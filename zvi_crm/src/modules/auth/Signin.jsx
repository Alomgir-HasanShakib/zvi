import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import heading from "../../assets/logo/brand (1).png";
import logo from "../../assets/logo/1714770644226.jpeg";
import { authService, handleApiError } from "@/axios/axios";
import toast, { Toaster } from "react-hot-toast";

const Signin = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, reset } = useForm();

 const onSubmit = async (data) => {
  if (!data?.email || !data?.password) {
    toast.error("Please fill in both email and password.");
    return;
  }

  try {
    await authService.login(data);

    reset();
    toast.success("Successfully logged in!");
    navigate("/");
  } catch (error) {
    console.error(error);

    if (error?.response?.status === 401) {
      toast.error("Incorrect email or password.");
    } else {
      toast.error("Login failed. Please try again.");
    }
  }
};


  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="flex flex-col-reverse md:flex-row w-full max-w-4xl rounded-lg bg-white shadow-md">
        <div className="flex flex-col md:w-1/2 items-center justify-center p-10">
          <img className="mb-6 w-64" src={heading} alt="Brand Logo" />

          <div className="w-full">
            <div className="mb-4">
              <input
                {...register("email")}
                type="email"
                className="w-full rounded border p-2 text-sm focus:border-blue-400 focus:outline-none"
                placeholder="Email"
              />
            </div>

            <div className="mb-6">
              <input
                {...register("password")}
                type="password"
                className="w-full rounded border p-2 text-sm focus:border-blue-400 focus:outline-none"
                placeholder="Password"
              />
            </div>

            <button
              onClick={handleSubmit(onSubmit)}
              className="w-full rounded bg-blue-800 py-2 text-sm font-bold text-white hover:bg-blue-700"
            >
              SIGN IN
            </button>
          </div>
          <Toaster />
        </div>

        <div className="md:w-1/2 flex flex-col bg-blue-300 bg-opacity-45 items-center justify-center p-10">
          <img src={logo} alt="Logo" className="h-48 w-48" />
          <h2 className="mt-4 text-xl font-bold text-blue-600">
            Welcome Back!
          </h2>
          <p className="mt-2 text-center text-sm text-blue-600">
            Stay secure with facial recognition technology.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signin;
