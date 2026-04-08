import { useCallback, useState } from "react";
import Input from "@/components/input";
import axios from "axios";
import { signIn } from "next-auth/react";
import { useRouter } from "next/router";

import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

const Signup = () => {
     const router = useRouter();
     const [email, setEmail] = useState("");
     const [name, setName] = useState("");
     const [password, setPassword] = useState("");

     const register = useCallback(async () => {
          try {
               await axios.post("/api/register", {
                    email,
                    name,
                    password,
               });
               await signIn("credentials", {
                    email,
                    password,
                    callbackUrl: "/profiles",
               });
          } catch (error) {
               console.log(error);
          }
     }, [email, name, password]);

     return (
          <div className="relative min-h-screen w-full bg-black bg-[url('/images/hero_auth.jpg')] bg-cover bg-center bg-no-repeat bg-fixed">
               <div className="min-h-screen w-full bg-black/50">
                    <nav className="px-15 py-10">
                         <img src="/images/logo2.svg" alt="Netflix" className="h-15 w-auto" />
                    </nav>
                    <div className="flex justify-center">
                         <div className="bg-black bg-opacity-70 px-16 py-15 self-center mt-2 lg:w-2/5 lg:max-w-md rounded-md w-full">
                              <h2 className="text-white text-4xl mb-8 font-semibold">Register</h2>
                              <div className="flex flex-col gap-4">
                                   <Input
                                        label="Username"
                                        onChange={(ev: any) => setName(ev.target.value)}
                                        id="name"
                                        value={name}
                                        placeholder="Username"
                                   />
                                   <Input
                                        label="Email"
                                        onChange={(ev: any) => setEmail(ev.target.value)}
                                        id="email"
                                        type="email"
                                        value={email}
                                        placeholder="Email"
                                   />
                                   <Input
                                        label="Password"
                                        onChange={(ev: any) => setPassword(ev.target.value)}
                                        id="password"
                                        type="password"
                                        value={password}
                                        placeholder="Password"
                                   />
                              </div>

                              <button
                                   type="button"
                                   onClick={register}
                                   className="bg-red-600 py-3 text-white rounded-md w-full mt-10 hover:bg-red-700 transition"
                              >
                                   Sign up
                              </button>
                              <div className="flex flex-row items-center gap-4 mt-8 justify-center">
                                   <div
                                        onClick={() => signIn("google", { callbackUrl: "/" })}
                                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition"
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) =>
                                             e.key === "Enter" && signIn("google", { callbackUrl: "/" })
                                        }
                                   >
                                        <FcGoogle size={30} />
                                   </div>
                                   <div
                                        onClick={() => signIn("github", { callbackUrl: "/" })}
                                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition"
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) =>
                                             e.key === "Enter" && signIn("github", { callbackUrl: "/" })
                                        }
                                   >
                                        <FaGithub size={30} />
                                   </div>
                              </div>
                              <p className="text-neutral-500 mt-12">
                                   Already have an account?
                                   <span
                                        onClick={() => router.push("/auth")}
                                        className="text-white ml-1 hover:underline cursor-pointer"
                                   >
                                        Login
                                   </span>
                              </p>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default Signup;
