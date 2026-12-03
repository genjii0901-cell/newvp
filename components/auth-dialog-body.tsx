"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";
import {
  PERSONAL_MONTHLY_JPY,
  PRINT_PAGE_JPY,
  TEACHER_MONTHLY_JPY,
  TRIAL_HEADLINE,
  TRIAL_TERMS,
} from "@/lib/personal-pricing";
import type { SignupPlan } from "@/lib/registration-plans";

const yen = (value: number) => value.toLocaleString("ja-JP");

// 会員登録・ログインの中身（2か所のダイアログで共通）。
// 新規登録は「①プランを選ぶ → ②アカウントを作る」の2段階にして、1画面に詰め込まない。
export default function AuthDialogBody({
  mode,
  onModeChange,
  signupPlan,
  teacherSelected,
  introEligible,
  onSelectPlan,
  email,
  onEmailChange,
  password,
  onPasswordChange,
  passwordConfirm,
  onPasswordConfirmChange,
  showPassword,
  onToggleShowPassword,
  ready,
  submitting,
  onSubmit,
  onOAuth,
  lineEnabled,
  reason,
  notReadyText,
  footer,
}: {
  mode: "login" | "signup";
  onModeChange: (mode: "login" | "signup") => void;
  signupPlan: SignupPlan;
  teacherSelected: boolean;
  introEligible: boolean;
  onSelectPlan: (plan: SignupPlan) => void;
  email: string;
  onEmailChange: (value: string) => void;
  password: string;
  onPasswordChange: (value: string) => void;
  passwordConfirm: string;
  onPasswordConfirmChange: (value: string) => void;
  showPassword: boolean;
  onToggleShowPassword: () => void;
  ready: boolean;
  submitting: boolean;
  onSubmit: () => void;
  onOAuth: (provider: "google" | "line") => void;
  lineEnabled: boolean;
  reason?: string;
  notReadyText?: string;
  footer?: ReactNode;
}) {
  const [step, setStep] = useState<"plan" | "account">(teacherSelected ? "account" : "plan");
  useEffect(() => {
    if (teacherSelected) setStep("account");
  }, [teacherSelected]);

  const showPlanStep = mode === "signup" && step === "plan" && !teacherSelected;
  const personal = signupPlan === "personal";
  const title = mode === "login" ? "ログイン" : showPlanStep ? "プランを選ぶ" : "アカウントを作成";
  const planLabel = teacherSelected
    ? "Teacher（塾・学校向け）"
    : personal
      ? `Personal（${introEligible ? TRIAL_HEADLINE : `月${yen(PERSONAL_MONTHLY_JPY)}円`}）`
      : "無料会員";

  return (
    <div>
      <p className="text-[11px] font-black text-blue-700 sm:text-xs">Vocab Print Pro</p>
      <h3 className="mt-0.5 pr-10 text-lg font-black leading-tight text-slate-950 sm:text-xl">{title}</h3>

      <div className="mt-3 grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-sm font-black">
        {(["signup", "login"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => onModeChange(value)}
            className={`rounded-lg py-2 ${mode === value ? "bg-white text-blue-700 shadow-sm" : "text-slate-500"}`}
          >
            {value === "signup" ? "新規登録" : "ログイン"}
          </button>
        ))}
      </div>

      {reason ? <p className="mt-3 rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold leading-5 text-blue-800">{reason}</p> : null}

      {showPlanStep ? (
        <div className="mt-3 space-y-2">
          <p className="text-[11px] font-black text-slate-500">ステップ 1/2</p>
          <PlanOption
            selected={personal}
            onSelect={() => onSelectPlan("personal")}
            badge="おすすめ"
            title={introEligible ? <>Personalを<span className="text-blue-600">{TRIAL_HEADLINE}</span>で試す</> : <>Personal（月{yen(PERSONAL_MONTHLY_JPY)}円）</>}
            note={introEligible ? TRIAL_TERMS : "税込・自動更新。いつでも解約できます。"}
            points={["印刷回数無制限・透かしなし", "聞き流しの英語→日本語・速さ・回数", "単語チェックの全設定"]}
          />
          <PlanOption
            selected={!personal}
            onSelect={() => onSelectPlan("free")}
            title="無料会員"
            note={`聞き流し（英語だけ）と四択が使えます。印刷は1ページ${PRINT_PAGE_JPY}円。`}
          />
          <button
            type="button"
            onClick={() => setStep("account")}
            className="mt-1 w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-black text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700 sm:text-base"
          >
            次へ（アカウントを作成）
          </button>
          <p className="text-center text-[11px] font-bold leading-4 text-slate-400">
            登録だけでは課金されません。{personal ? "Personalは登録後、決済画面で料金と更新条件を確認してから申し込みます。" : ""}
          </p>
        </div>
      ) : (
        <div className="mt-3">
          {mode === "signup" ? (
            <div className="flex items-center justify-between gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2">
              <p className="min-w-0 text-xs font-black text-slate-800">
                <span className="text-slate-500">ステップ 2/2・</span>{planLabel}
                {teacherSelected ? <span className="block text-[11px] font-bold text-slate-500">月{yen(TEACHER_MONTHLY_JPY)}円（税込・自動更新）</span> : null}
              </p>
              {!teacherSelected ? (
                <button type="button" onClick={() => setStep("plan")} className="shrink-0 text-xs font-black text-blue-700 underline">
                  変更
                </button>
              ) : null}
            </div>
          ) : null}

          <div className="mt-3 grid grid-cols-1 gap-2">
            <button
              type="button"
              onClick={() => onOAuth("google")}
              disabled={!ready || submitting}
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
            >
              <span className="font-black">
                <span className="text-blue-600">G</span><span className="text-red-500">o</span><span className="text-yellow-500">o</span><span className="text-blue-600">g</span><span className="text-emerald-600">l</span><span className="text-red-500">e</span>
              </span>
              で続ける
            </button>
            {lineEnabled ? (
              <button
                type="button"
                onClick={() => onOAuth("line")}
                disabled={!ready || submitting}
                className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#06c755] px-4 text-sm font-bold text-white hover:bg-[#05b64d] disabled:opacity-60"
              >
                <span className="rounded bg-white px-1.5 py-0.5 text-[11px] font-black text-[#06c755]">LINE</span>
                で続ける
              </button>
            ) : null}
          </div>

          <div className="my-3 flex items-center gap-3 text-[11px] font-bold text-slate-400">
            <span className="h-px flex-1 bg-slate-200" />
            <span>またはメールアドレス</span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <form
            className="space-y-2.5"
            onSubmit={(event) => {
              event.preventDefault();
              onSubmit();
            }}
          >
            <label className="block">
              <span className="text-xs font-black text-slate-700">メールアドレス</span>
              <input
                value={email}
                onChange={(event) => onEmailChange(event.target.value)}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="example@mail.com"
                disabled={!ready || submitting}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className="text-xs font-black text-slate-700">パスワード{mode === "signup" ? <span className="font-bold text-slate-400">（6文字以上）</span> : null}</span>
              <span className="relative mt-1 block">
                <input
                  value={password}
                  onChange={(event) => onPasswordChange(event.target.value)}
                  type={showPassword ? "text" : "password"}
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  disabled={!ready || submitting}
                  className={`${inputClass} mt-0 pr-11`}
                />
                <button
                  type="button"
                  onClick={onToggleShowPassword}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                  aria-label={showPassword ? "パスワードを隠す" : "パスワードを表示"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>
            {mode === "signup" ? (
              <label className="block">
                <span className="text-xs font-black text-slate-700">パスワード（確認）</span>
                <input
                  value={passwordConfirm}
                  onChange={(event) => onPasswordConfirmChange(event.target.value)}
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  disabled={!ready || submitting}
                  className={inputClass}
                />
              </label>
            ) : null}
            <button
              type="submit"
              disabled={!ready || submitting}
              className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-black text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700 disabled:bg-slate-300 disabled:shadow-none sm:text-base"
            >
              {submitting ? "処理中..." : mode === "login" ? "ログインする" : "アカウントを作成する"}
            </button>
          </form>
          {mode === "signup" ? (
            <p className="mt-2 text-[11px] font-bold leading-4 text-slate-400">登録後に確認メールが届きます。メール内のリンクを開くと登録が完了します。</p>
          ) : null}
          {!ready && notReadyText ? <p className="mt-2 rounded-lg bg-slate-50 p-2.5 text-xs font-bold text-slate-600">{notReadyText}</p> : null}
        </div>
      )}
      {footer}
    </div>
  );
}

// 16px以上にしてiPhoneで入力時に画面が拡大されないようにする。
const inputClass =
  "mt-1 block h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-base text-slate-900 placeholder:text-slate-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-slate-50";

function PlanOption({
  selected,
  onSelect,
  badge,
  title,
  note,
  points,
}: {
  selected: boolean;
  onSelect: () => void;
  badge?: string;
  title: ReactNode;
  note: string;
  points?: string[];
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`flex w-full items-start gap-2.5 rounded-xl border-2 p-3 text-left transition ${
        selected ? "border-blue-600 bg-blue-50/60" : "border-slate-200 bg-white hover:bg-slate-50"
      }`}
    >
      <span className={`mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full border-2 ${selected ? "border-blue-600" : "border-slate-300"}`}>
        {selected ? <span className="h-2 w-2 rounded-full bg-blue-600" /> : null}
      </span>
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-1.5 text-sm font-black text-slate-900 sm:text-base">
          {title}
          {badge ? <span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-[10px] font-black text-white">{badge}</span> : null}
        </span>
        <span className="mt-0.5 block text-[11px] font-bold leading-4 text-slate-500 sm:text-xs">{note}</span>
        {points ? (
          <span className="mt-1 block text-[11px] font-bold leading-4 text-slate-700 sm:text-xs">{points.join("／")}</span>
        ) : null}
      </span>
    </button>
  );
}
