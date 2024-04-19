"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {z} from "zod";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
// import Logo from "/hilton.png";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import AuthService from "@/services/auth.service.tsx";
import {loginFormSchema} from "@/lib/schema/auth.ts";
import {Link} from "react-router-dom";
export default function LoginPage() {
    const form = useForm<z.infer<typeof loginFormSchema>>({
        resolver: zodResolver(loginFormSchema),
    })
    const {useHandleLoginService}=AuthService();
    const {mutate:handleLogin}=useHandleLoginService();
    function onSubmit(values: z.infer<typeof loginFormSchema>) {
        handleLogin(values);
    }
    return (
        <div className="w-full bg-white lg:grid items-center  lg:grid-cols-2 min-h-[100vh]">
            <div className="flex  items-center justify-center py-12">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="mx-auto  grid gap-6">
                        <div className="flex flex-col justify-center items-center gap-2 text-center">
                            {/*<img src={Logo}/>*/}
                            <img src={"/hilton-white.png"}/>
                            <p className="text-balance text-muted-foreground">
                                Enter your email below to login to your account
                            </p>
                        </div>
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Username</FormLabel>
                                            <FormControl>
                                                <Input
                                                    id="email"
                                                    type="text"
                                                    placeholder="Username or Email"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Password</Label>
                                    <Link
                                        to="/forgot-password"
                                        className="ml-auto inline-block text-sm underline"
                                    >
                                        Forgot your password?
                                    </Link>
                                </div>
                                <FormField
                                    control={form.control}
                                    name="pwd"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormControl>
                                                <Input placeholder={"********"} {...field} id="pwd" type="password"/>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <Button type="submit" className="w-full hover:bg-red-700 text-white bg-zinc-900">
                                Login
                            </Button>
                            {/*<Button variant="outline" className="w-full">*/}
                            {/*    Login with Google*/}
                            {/*</Button>*/}
                        </div>
                        {/*<div className="mt-4 text-center text-sm">*/}
                        {/*    Don&apos;t have an account?{" "}*/}
                        {/*    <Link href="#" className="underline">*/}
                        {/*        Sign up*/}
                        {/*    </Link>*/}
                        {/*</div>*/}
                    </form>
                </Form>
            </div>
            <div className="hidden bg-muted lg:block">
                {/*<img width={600} height={600} src={"/pharma-bg.jpg"}/>*/}
                {/*<Image*/}
                {/*    src="/placeholder.svg"*/}
                {/*    alt="Image"*/}
                {/*    width="1920"*/}
                {/*    height="1080"*/}
                {/*    className="h-full flarebg w-full object-cover dark:brightness-[0.2] dark:grayscale"*/}
                {/*/>*/}
                <div className="h-full bg-white  w-full object-cover dark:brightness-[0.2] dark:grayscale">
                  <img className={"h-[600px]"} src={"/supply-chain.jpg"}/>
                </div>
            </div>
        </div>
    )
}
