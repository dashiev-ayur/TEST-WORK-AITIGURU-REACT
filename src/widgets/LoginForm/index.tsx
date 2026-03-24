import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";

import { useNavigate } from "@tanstack/react-router";
import { login } from "@/shared/api";

import {
  AuthLogo,
  Button,
  LabeledCheckbox,
  LabeledInput,
  OrDivider,
} from "@/shared/components";

import {
  IconClear,
  IconEye,
  IconEyeOff,
  IconLock,
  IconUser,
} from "@/shared/icons";

const loginSchema = z.object({
  login: z.string().min(1, "Введите логин"),
  password: z.string().min(1, "Введите пароль"),
  remember: z.boolean(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

const LoginForm = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { control, handleSubmit, setValue } = useForm<LoginFormValues>(
    {
      resolver: zodResolver(loginSchema),
      defaultValues: {
        login: "",
        password: "",
        remember: false,
      },
    },
  );

  const loginValue = useWatch({ control, name: "login" });

  const onSubmit = async (data: LoginFormValues) => {
    setIsSubmitting(true);
    try {
      await login({
        username: data.login,
        password: data.password,
        expiresInMins: data.remember ? 60 * 24 * 7 : 60,
        remember: data.remember,
      });
      toast.success("Вход выполнен");
      navigate({ to: "/" });
    } catch {
      toast.error("Не удалось войти. Проверьте логин и пароль.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="w-full max-w-[527px] max-h-[660px] 
        p-10 pt-5 pb-5 bg-white
        rounded-[40px] 
        text-center shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <AuthLogo />

      <h1 className="font-semibold text-[36px] mt-2 mb-2 leading-tight tracking-tight text-neutral-900">
        Добро пожаловать!
      </h1>

      <p className="mb-6 text-[18px] text-neutral-400">
        Пожалуйста, авторизируйтесь
      </p>

      <div className="flex flex-col gap-5">
        <LabeledInput
          control={control}
          name="login"
          label="Логин"
          autoComplete="username"
          leftIcon={<IconUser />}
          rightSlot={
            loginValue ? (
              <button
                type="button"
                onClick={() =>
                  setValue("login", "", { shouldValidate: true, shouldDirty: true })
                }
                className="rounded-md p-1 text-neutral-300 transition hover:bg-neutral-100 hover:text-neutral-500"
                aria-label="Очистить поле логина"
              >
                <IconClear />
              </button>
            ) : null
          }
        />

        <LabeledInput
          control={control}
          name="password"
          label="Пароль"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          leftIcon={<IconLock />}
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="rounded-md p-1 text-neutral-300 transition hover:bg-neutral-100 hover:text-neutral-500"
              aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
            >
              {showPassword ? <IconEye /> : <IconEyeOff />}
            </button>
          }
        />
      </div>

      <LabeledCheckbox
        control={control}
        name="remember"
        label="Запомнить данные"
        className="mt-5"
      />

      <div className="mt-7">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Вход…" : "Войти"}
        </Button>
      </div>

      <OrDivider />

      <p className="text-[15px] text-neutral-400">
        Нет аккаунта?{" "}
        <a
          href="#register"
          className="font-semibold text-[#2563eb] hover:underline"
        >
          Создать
        </a>
      </p>
    </form>
  );
};

export default LoginForm;
