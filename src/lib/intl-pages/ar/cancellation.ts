import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const cancellation: LegalPageContent = {
  title: 'سياسة الإلغاء والاسترداد',
  description:
    'كيفية إلغاء اشتراك Nutree، وما يبقى من الوصول بعد الإلغاء، وكيف يُعالَج الاسترداد في كل متجر.',
  toc: 'المحتويات',
  backHome: 'العودة إلى الصفحة الرئيسية',
  home: 'الصفحة الرئيسية',
  copyright: 'Nutree. جميع الحقوق محفوظة.',
  links: { privacy: 'سياسة الخصوصية', terms: 'شروط الخدمة' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.2',
  sections: [
    {
      title: 'نظرة عامة',
      body: [
        `يُباع Nutree عبر أربع قنوات: الشراء داخل التطبيق على Apple، والشراء داخل التطبيق على Google Play، والدفع عبر الويب من خلال Paddle، وتحويل بنكي لمرة واحدة عبر VietQR. مقدّم الخدمة: ${LEGAL_COMPANY.legalNameEn}. العنوان: ${LEGAL_COMPANY.addressEn}. المساعدة في الإلغاء: Facebook Messenger أو ${LEGAL_COMPANY.email}.`,
        'يمكن لمشتريات Apple وGoogle Play وPaddle أن تتجدد إلى أن تُلغى في تلك القناة. VietQR دفعة لمرة واحدة ولا يتجدد تلقائيًا.',
        'يدعم Nutree الاسترداد خلال 14 يومًا من الشراء. يشمل ذلك مشتريات VietQR والدفع عبر الويب وGoogle Play وApp Store. بالنسبة إلى مشتريات App Store، تقرر Apple الاسترداد وفق إجراءاتها الخاصة. Paddle هو التاجر المسجَّل للدفع عبر الويب. راجع [شروط المشتري لدى Paddle](https://www.paddle.com/legal/buyer-terms). لا يُعد ذلك تنازلًا عن حق للمستهلك لا يجيز القانون الواجب التطبيق التنازل عنه.',
      ],
    },
    {
      title: 'كيفية الإلغاء',
      body: [
        'الدفع عبر ويب Nutree (Paddle): استخدم رابط «إدارة الاشتراك» في رسالة معاملة Paddle، أو زُر [paddle.net](https://paddle.net).',
        'الشراء داخل التطبيق على Apple: افتح الإعدادات على iPhone أو iPad، ثم انقر اسمك، ثم انقر الاشتراكات. اختر Nutree، ثم انقر إلغاء الاشتراك، وأكّد.',
        'الشراء داخل التطبيق على Google Play: Google Play ← الملف الشخصي ← المدفوعات والاشتراكات ← الاشتراكات ← Nutree ← إلغاء.',
        'VietQR: لا يوجد تجديد يُلغى. التحويل لمرة واحدة. يُدعم الاسترداد خلال 14 يومًا من شراء عبر VietQR؛ تواصل مع Nutree مع إيصال التحويل.',
        'حذف تطبيق Nutree أو حساب Nutree لا يلغي اشتراك Apple أو Google Play أو Paddle.',
      ],
    },
    {
      title: 'ماذا يحدث بعد الإلغاء',
      body: [
        'بعد إلغاء ناجح، يتوقف التجديد التلقائي. تحتفظ بالميزات المدفوعة حتى نهاية فترة الفوترة الحالية التي دُفعت بالفعل.',
        'عند انتهاء الفترة، ينتهي الوصول المدفوع ما لم تُعد الاشتراك. قد تبقى الميزات غير المدفوعة أو المحدودة، إن وُجدت، متاحة وفق تصميم المنتج.',
        'يمكنك إعادة الاشتراك لاحقًا عبر أي قناة شراء متاحة لـ Nutree.',
      ],
    },
    {
      title: 'الدفع عبر الويب من خلال Paddle',
      body: [
        'المشتريات التي تتم عبر الدفع على ويب Nutree تعالجها Paddle. Paddle هو التاجر المسجَّل لتلك المشتريات.',
        'يُدعم الاسترداد خلال 14 يومًا من شراء عبر الدفع على الويب. اطلبه عبر Paddle أو تواصل مع Nutree. راجع [شروط المشتري لدى Paddle](https://www.paddle.com/legal/buyer-terms).',
        'لا يُعد ذلك تنازلًا عن حق للمستهلك لا يجيز القانون الواجب التطبيق التنازل عنه.',
        `للمساعدة في العثور على معاملة Paddle، استخدم Facebook Messenger أو راسل ${LEGAL_COMPANY.email} مع بريد حساب Nutree ومعرّف المعاملة والتاريخ والمبلغ.`,
      ],
    },
    {
      title: 'استرداد مشتريات Google Play داخل التطبيق',
      body: [
        'خلال 48 ساعة من خصم Google Play، يمكنك طلب استرداد داخل Google Play بالحساب الذي دفع. تراجع Google هذه الطلبات وتبت فيها. راجع [طلب استرداد على Google Play](https://support.google.com/googleplay/answer/15574897).',
        'يُدعم الاسترداد خلال 14 يومًا من شراء عبر Google Play. بعد 48 ساعة، تواصل مع Nutree. نراجع كل طلب ويمكننا تنفيذ الاسترداد عبر Google Play.',
        'إلغاء اشتراك Google Play يوقف التجديدات اللاحقة. وهو لا يسترد خصمًا تم بالفعل.',
        `للتواصل مع Nutree، استخدم Facebook Messenger أو راسل ${LEGAL_COMPANY.email} مع بريد حساب Nutree ورقم الطلب الظاهر في إيصال Google Play.`,
      ],
    },
    {
      title: 'استرداد مشتريات iOS داخل التطبيق (Apple App Store)',
      body: [
        'يُدعم الاسترداد خلال 14 يومًا من شراء عبر App Store. بالنسبة إلى المشتريات التي يعالجها Apple App Store، تقرر Apple الاسترداد وفق إجراءاتها الخاصة.',
        'زُر [reportaproblem.apple.com](https://reportaproblem.apple.com)، وسجّل الدخول بمعرّف Apple المستخدم في الشراء، واختر معاملة Nutree، ثم أرسل طلب الاسترداد.',
        `للمساعدة في التفعيل أو في غياب الوصول بعد دفع عبر App Store، استخدم Facebook Messenger أو راسل ${LEGAL_COMPANY.email} مع بريد حساب Nutree وإيصال Apple أو معرّف المعاملة.`,
      ],
    },
    {
      title: 'حذف الحساب مقابل الإلغاء',
      body: [
        'ألغِ اشتراك Apple أو Google Play أو Paddle في تلك القناة، باتباع الخطوات أعلاه. لا يتجدد VietQR، لذلك لا يوجد تجديد يُلغى.',
        'حذف حساب Nutree = عنصر التحكم بالحساب داخل التطبيق الموضَّح في صفحة الحذف العامة. لا تعد هذه السياسة بتاريخ تُمحى فيه البيانات.',
        'هذان إجراءان منفصلان. حذف الحساب لا يلغي اشتراك Apple أو Google Play أو Paddle.',
      ],
    },
    {
      title: 'التواصل والشكاوى',
      body: [
        `المساعدة في الإلغاء: [Facebook Messenger](https://m.me/1019820571221637) أو ${LEGAL_COMPANY.email}.`,
        'للشكاوى الرسمية أو التصعيد، راجع [سياسة الشكاوى](/ar/complaints).',
      ],
    },
  ],
};
