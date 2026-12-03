"use client";

import Link from "next/link";
import { PERSONAL_MONTHLY_JPY, TRIAL_HEADLINE, TRIAL_TERMS, TEACHER_ANNUAL_JPY, TEACHER_ANNUAL_MONTHLY_DISPLAY_JPY, TEACHER_MONTHLY_JPY } from "@/lib/personal-pricing";
import AutoRenewText from "@/components/auto-renew-text";
import { FREE_ACCOUNT_LABEL, type SignupPlan } from "@/lib/registration-plans";

const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;

// 登録画面のプラン表示。
// 普通の登録ではプランを選ばせない（アカウント作成だけ）。料金ページなどで申し込みを押して来た人には「選択中のプラン」だけを見せる。
export default function RegistrationPlanPicker({ value, onChange, introEligible, disabled = false, teacherSelected = false }: {
  value: SignupPlan;
  onChange: (plan: SignupPlan) => void;
  introEligible: boolean;
  disabled?: boolean;
  teacherSelected?: boolean;
}) {
  if (teacherSelected || value === "personal") {
    return (
      <div className="mt-4 rounded-lg border border-blue-300 bg-blue-50 p-3">
        <p className="text-xs font-black text-blue-700">選択中のプラン</p>
        {teacherSelected ? (
          <>
            <p className="mt-1 text-sm font-black text-slate-900">Teacher（塾・学校向け）</p>
            <p className="mt-0.5 text-xs leading-5 text-slate-600">月{yen(TEACHER_MONTHLY_JPY)}（税込）／年間は月換算{yen(TEACHER_ANNUAL_MONTHLY_DISPLAY_JPY)}（年{yen(TEACHER_ANNUAL_JPY)}）・自動更新</p>
          </>
        ) : (
          <>
            <p className="mt-1 text-base font-black text-slate-900">
              {introEligible ? <>Personalを<span className="text-blue-600">{TRIAL_HEADLINE}</span>で試す</> : "Personal"}
              <span className="ml-1.5 rounded-full bg-blue-600 px-2 py-0.5 align-middle text-[10px] font-black text-white">おすすめ</span>
            </p>
            <p className="mt-0.5 text-xs leading-5 text-slate-600">
              {introEligible ? TRIAL_TERMS : `月${yen(PERSONAL_MONTHLY_JPY)}（税込・自動更新）`}
            </p>
            <p className="mt-1 text-xs font-bold leading-5 text-slate-700">印刷回数無制限・透かしなし／聞き流しの英語→日本語・速さ・回数の調整／単語チェックの全設定</p>
          </>
        )}
        <p className="mt-2 text-xs leading-5 text-slate-500">アカウント登録後、Stripeの決済画面で料金と更新条件を確認してから申し込みます。登録だけでは課金されません。</p>
        <button type="button" disabled={disabled} onClick={() => onChange("free")} className="mt-2 py-1 text-xs font-black text-blue-700 underline disabled:opacity-50">
          プランはあとで選ぶ（無料会員として登録。聞き流しは英語だけ・印刷は1ページ50円）
        </button>
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
      <p className="text-sm font-black text-slate-900"><AutoRenewText text={FREE_ACCOUNT_LABEL} /></p>
      <p className="mt-1 text-xs leading-5 text-slate-600">
        無料会員は、聞き流し（英語だけ）と四択が使えます。印刷は1ページ50円です。
      </p>
      {introEligible ? (
        <button type="button" disabled={disabled} onClick={() => onChange("personal")} className="mt-2 w-full rounded-lg border-2 border-blue-500 bg-white px-3 py-2 text-sm font-black text-blue-700 disabled:opacity-50">
          {TRIAL_HEADLINE}でPersonalを試す（おすすめ）
        </button>
      ) : null}
      <Link href="/pricing" className="mt-1 inline-block py-1 text-xs font-black text-blue-700 underline">料金プランを見る</Link>
    </div>
  );
}
