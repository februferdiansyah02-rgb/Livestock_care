import { Form, Head } from '@inertiajs/react';
import { useState } from 'react';

import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';


import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';

// @chisel-registration
import { register } from '@/routes';
// @end-chisel-registration

import { store } from '@/routes/login';
import { request } from '@/routes/password';

// @chisel-passkeys
import PasskeyVerify from '@/components/passkey-verify';
// @end-chisel-passkeys


type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    const [imageError, setImageError] = useState(false);

    return (
        <>
            <Head title="Login | Livestock Care" />

            {/* Passkey */}
            {/* @chisel-passkeys */}
            <PasskeyVerify />
            {/* @end-chisel-passkeys */}

            <main className="min-h-screen bg-[#f5f2e9] lg:grid lg:grid-cols-2">

                {/* ================= LEFT SECTION ================= */}

                <section className="relative flex min-h-[650px] flex-col overflow-hidden bg-[#103e32] px-8 py-8 text-white sm:px-12 lg:min-h-screen lg:px-16">

                    {/* Decorative Circles */}

                    <div className="pointer-events-none absolute -left-28 top-1/4 h-80 w-80 rounded-full border border-white/10" />

                    <div className="pointer-events-none absolute -left-16 top-[28%] h-64 w-64 rounded-full border border-white/10" />

                    {/* Logo */}

                    <div className="relative z-10 flex items-center justify-between">

                        <div className="flex items-center gap-3">

                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d9ee75] text-[#103e32]">

                                <svg
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="h-7 w-7"
                                >
                                    <path d="M19.5 3C11 3.5 5 7.5 5 14c0 3.5 2.5 6 5.5 6 7 0 9-10 9-17ZM4 21c2-4 5-7 10-10-4 1-8 4-10 10Z" />
                                </svg>

                            </div>

                            <div>
                                <h1 className="text-sm font-bold tracking-[0.2em]">
                                    LIVESTOCK
                                </h1>

                                <p className="mt-1 text-[9px] tracking-[0.35em] text-[#d9ee75]">
                                    CARE
                                </p>
                            </div>

                        </div>

                        <div className="hidden items-center gap-2 text-xs font-semibold tracking-[0.2em] text-white/60 sm:flex">

                            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#d9ee75] shadow-[0_0_12px_#d9ee75]" />

                            SISTEM AKTIF

                        </div>

                    </div>

                    {/* Main Heading */}

                    <div className="relative z-10 mt-20 max-w-xl lg:mt-24">

                        <div className="mb-6 flex items-center gap-3">

                            <span className="h-[2px] w-9 bg-[#d9ee75]" />

                            <p className="text-xs font-bold tracking-[0.25em] text-[#d9ee75]">
                                PLATFORM TERNAK MASA KINI
                            </p>

                        </div>

                        <h2 className="font-serif text-5xl leading-[1.08] font-bold tracking-tight sm:text-6xl lg:text-[64px]">

                            Rawat lebih

                            <br />

                            dekat.{' '}

                            <span className="text-[#d9ee75]">
                                Tumbuh
                            </span>

                            <br />

                            lebih hebat.

                        </h2>

                        <p className="mt-7 max-w-md text-sm leading-7 text-white/60">

                            Kelola peternakan dengan lebih mudah.
                            Pantau kesehatan sapi dan kambing,
                            serta tingkatkan produktivitas ternak
                            Anda dalam satu platform.

                        </p>

                    </div>

                    {/* Livestock Visual */}

                    <div className="relative mt-auto flex justify-end pt-12">
                        <div className="relative h-[260px] w-full max-w-[520px] overflow-hidden rounded-tl-[180px] bg-[#0d3329] sm:h-[320px] lg:h-[340px]">
                            {!imageError ? (
                                <img
                                    src="/images/gambar_sapi_and_kambing.png"
                                    alt="Sapi dan kambing di peternakan"
                                    className="h-full w-full object-cover object-center"
                                    onError={() => setImageError(true)}
                                />
                            ) : (
                                <div className="flex h-full w-full flex-col justify-between p-8 sm:p-10">
                                    <p className="text-[10px] font-bold tracking-[0.25em] text-[#d9ee75]/80">
                                        MONITORING TERNAK
                                    </p>
                                    <div>
                                        <p className="font-serif text-3xl leading-tight text-white sm:text-4xl">
                                            Sapi &amp; kambing
                                            <br />
                                            lebih terpantau.
                                        </p>
                                        <p className="mt-3 max-w-[260px] text-xs leading-6 text-white/60">
                                            Catat kesehatan, jadwal, dan perkembangan ternak dalam satu tempat.
                                        </p>
                                    </div>
                                </div>
                            )}
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#103e32]/35 to-transparent" />
                        </div>
                    </div>

                    {/* Footer */}

                    <div className="relative z-10 mt-5 flex items-center justify-between text-[10px] tracking-wider text-white/40">

                        <p>© 2026 LIVESTOCK CARE</p>

                        <p>SMART FARM MANAGEMENT</p>

                    </div>

                </section>


                {/* ================= RIGHT SECTION ================= */}

                <section className="relative flex min-h-screen flex-col bg-[#f5f2e9] px-7 py-8 sm:px-12 lg:px-16">

                    {/* Background Number */}

                    <div className="pointer-events-none absolute right-8 top-16 select-none font-serif text-[180px] leading-none font-bold text-[#103e32]/[0.025]">
                        01
                    </div>

                    {/* Help Button */}

                    <div className="relative z-10 flex items-center justify-end gap-4 text-xs">
                        <span className="text-[#82918a]">Ada kendala?</span>
                        <a
                            href="mailto:support@livestockcare.com"
                            className="rounded-full border border-[#d9ddd3] px-5 py-3 font-semibold text-[#103e32] transition hover:bg-[#103e32] hover:text-white"
                        >
                            Pusat bantuan
                        </a>
                    </div>


                    {/* Login Content */}

                    <div className="relative z-10 mx-auto my-auto w-full max-w-[440px] py-16">

                        {/* Portal Label */}

                        <div className="mb-8 flex items-center gap-3">

                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#dceca0] text-xs font-bold text-[#103e32]">
                                01
                            </span>

                            <span className="text-[11px] font-bold tracking-[0.2em] text-[#55766a]">
                                PORTAL PETERNAK
                            </span>

                        </div>


                        {/* Welcome Heading */}

                        <h2 className="font-serif text-5xl leading-[1.1] font-bold tracking-tight text-[#103e32] sm:text-6xl">

                            Selamat

                            <br />

                            datang

                            <br />

                            <span className="text-[#78966b] italic">
                                kembali.
                            </span>

                        </h2>

                        <p className="mt-6 max-w-sm text-sm leading-7 text-[#87938c]">

                            Pantau kesehatan sapi dan kambing Anda,
                            lalu lanjutkan aktivitas peternakan
                            hari ini.

                        </p>


                        {/* ================= FORM LOGIN ================= */}

                        <Form
                            {...store.form()}
                            resetOnSuccess={['password']}
                            className="mt-10 flex flex-col gap-7"
                        >
                            {({ processing, errors }) => (

                                <>

                                    {/* Email */}

                                    <div className="grid gap-3">

                                        <Label
                                            htmlFor="email"
                                            className="text-[11px] font-bold tracking-[0.13em] text-[#315b4d]"
                                        >
                                            EMAIL
                                        </Label>

                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoFocus
                                            autoComplete="username"
                                            placeholder="peternak@email.com"
                                            className="h-12 rounded-none border-0 border-b border-[#c9d0c5] bg-transparent px-0 text-sm text-[#103e32] shadow-none focus-visible:border-[#103e32] focus-visible:ring-0"
                                        />

                                        <InputError message={errors.email} />

                                    </div>


                                    {/* Password */}

                                    <div className="grid gap-3">

                                        <div className="flex items-center justify-between">

                                            <Label
                                                htmlFor="password"
                                                className="text-[11px] font-bold tracking-[0.13em] text-[#315b4d]"
                                            >
                                                KATA SANDI
                                            </Label>

                                            {canResetPassword && (

                                                <TextLink
                                                    href={request()}
                                                    className="text-xs font-semibold text-[#315b4d] hover:text-[#78966b]"
                                                >
                                                    Lupa kata sandi?
                                                </TextLink>

                                            )}

                                        </div>

                                        <PasswordInput
                                            id="password"
                                            name="password"
                                            required
                                            autoComplete="current-password"
                                            placeholder="Minimal 6 karakter"
                                            className="h-12 rounded-none border-0 border-b border-[#c9d0c5] bg-transparent px-0 text-sm shadow-none focus-visible:border-[#103e32] focus-visible:ring-0"
                                        />

                                        <InputError message={errors.password} />

                                    </div>


                                    {/* Remember Me */}

                                    <div className="flex items-center gap-3">

                                        <Checkbox
                                            id="remember"
                                            name="remember"
                                            className="border-[#bdc7bb] data-[state=checked]:bg-[#103e32]"
                                        />

                                        <Label
                                            htmlFor="remember"
                                            className="cursor-pointer text-sm font-normal text-[#82918a]"
                                        >
                                            Ingat saya di perangkat ini
                                        </Label>

                                    </div>


                                    {/* Submit Button */}

                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="group mt-2 flex h-14 w-full items-center justify-between rounded-full bg-[#103e32] py-2 pr-2 pl-7 text-sm font-bold text-white shadow-lg shadow-[#103e32]/10 transition duration-300 hover:bg-[#195542]"
                                        data-test="login-button"
                                    >

                                        <span className="flex items-center gap-2">

                                            {processing && <Spinner />}

                                            {processing
                                                ? 'Memproses...'
                                                : 'Masuk ke akun'}

                                        </span>

                                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d9ee75] text-[#103e32] transition duration-300 group-hover:translate-x-1">

                                            <svg
                                                className="h-5 w-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M5 12h14m-6-6l6 6-6 6"
                                                />
                                            </svg>

                                        </span>

                                    </Button>


                                    {/* Registration */}

                                    {/* @chisel-registration */}

                                    <div className="mt-2 text-center text-sm text-[#82918a]">

                                        Belum memiliki akun?{' '}

                                        <TextLink
                                            href={register()}
                                            className="font-bold text-[#103e32] hover:text-[#78966b]"
                                        >
                                            Daftar sekarang
                                        </TextLink>

                                    </div>

                                    {/* @end-chisel-registration */}

                                </>

                            )}

                        </Form>


                        {/* Login Status */}

                        {status && (
                            <div className="mt-5 rounded-md border border-green-200 bg-green-50 px-4 py-3 text-center text-sm font-medium text-green-700">
                                {status}
                            </div>
                        )}
                    </div>


                    {/* Footer */}

                    <div className="relative z-10 flex justify-between border-t border-[#dfe1d7] pt-5 text-[10px] tracking-wider text-[#a1aaa0]">
                        <span>PRIVASI &amp; KEAMANAN</span>
                        <span>DIBUAT UNTUK PETERNAKAN LEBIH BAIK</span>
                    </div>

                </section>

            </main>
        </>
    );
}

Login.layout = {
    title: 'Log in to Livestock Care',
    description: 'Masuk ke akun Livestock Care Anda',
};