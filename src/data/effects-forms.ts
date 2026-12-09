import { lazy } from 'react';
const AddressPicker = lazy(() => import('../demos/forms/AddressPicker'));
const AgreementCheckbox = lazy(() => import('../demos/forms/AgreementCheckbox'));
const AmountInput = lazy(() => import('../demos/forms/AmountInput'));
const AutocompleteInput = lazy(() => import('../demos/forms/AutocompleteInput'));
const AutosaveInput = lazy(() => import('../demos/forms/AutosaveInput'));
const CharCountInput = lazy(() => import('../demos/forms/CharCountInput'));
const CheckboxGroup = lazy(() => import('../demos/forms/CheckboxGroup'));
const ClearableInput = lazy(() => import('../demos/forms/ClearableInput'));
const ColorSwatchInput = lazy(() => import('../demos/forms/ColorSwatchInput'));
const ConditionalFormSection = lazy(() => import('../demos/forms/ConditionalFormSection'));
const CreditCardInput = lazy(() => import('../demos/forms/CreditCardInput'));
const DatePickerPopover = lazy(() => import('../demos/forms/DatePickerPopover'));
const DateRangePicker = lazy(() => import('../demos/forms/DateRangePicker'));
const DragNumberInput = lazy(() => import('../demos/forms/DragNumberInput'));
const DualRangeSlider = lazy(() => import('../demos/forms/DualRangeSlider'));
const ElasticStepperInput = lazy(() => import('../demos/forms/ElasticStepperInput'));
const EmailSuffixSuggest = lazy(() => import('../demos/forms/EmailSuffixSuggest'));
const EmojiPickerInput = lazy(() => import('../demos/forms/EmojiPickerInput'));
const FileUploadCard = lazy(() => import('../demos/forms/FileUploadCard'));
const FloatingLabelInput = lazy(() => import('../demos/forms/FloatingLabelInput'));
const FormFillProgress = lazy(() => import('../demos/forms/FormFillProgress'));
const FormValidation = lazy(() => import('../demos/forms/FormValidation'));
const GlowBorderInput = lazy(() => import('../demos/forms/GlowBorderInput'));
const ImageUploadPreview = lazy(() => import('../demos/forms/ImageUploadPreview'));
const InertiaNumber = lazy(() => import('../demos/forms/InertiaNumber'));
const InlineEditInput = lazy(() => import('../demos/forms/InlineEditInput'));
const InputDissolve = lazy(() => import('../demos/forms/InputDissolve'));
const InputShakeError = lazy(() => import('../demos/forms/InputShakeError'));
const MarkedSlider = lazy(() => import('../demos/forms/MarkedSlider'));
const MaskedInput = lazy(() => import('../demos/forms/MaskedInput'));
const MentionInput = lazy(() => import('../demos/forms/MentionInput'));
const MonthPicker = lazy(() => import('../demos/forms/MonthPicker'));
const MultiFileUpload = lazy(() => import('../demos/forms/MultiFileUpload'));
const MultiSelectTags = lazy(() => import('../demos/forms/MultiSelectTags'));
const MultiStepForm = lazy(() => import('../demos/forms/MultiStepForm'));
const NumberKeypad = lazy(() => import('../demos/forms/NumberKeypad'));
const OtpInput = lazy(() => import('../demos/forms/OtpInput'));
const OutlinedNotchInput = lazy(() => import('../demos/forms/OutlinedNotchInput'));
const PasswordStrength = lazy(() => import('../demos/forms/PasswordStrength'));
const PasswordVisibility = lazy(() => import('../demos/forms/PasswordVisibility'));
const PhoneInput = lazy(() => import('../demos/forms/PhoneInput'));
const PrefixSuffixInput = lazy(() => import('../demos/forms/PrefixSuffixInput'));
const PricingSliderInput = lazy(() => import('../demos/forms/PricingSliderInput'));
const QuantityStepper = lazy(() => import('../demos/forms/QuantityStepper'));
const RadioGroup = lazy(() => import('../demos/forms/RadioGroup'));
const RatingStarsInput = lazy(() => import('../demos/forms/RatingStarsInput'));
const RecurrencePickerForm = lazy(() => import('../demos/forms/RecurrencePickerForm'));
const RichTextToolbar = lazy(() => import('../demos/forms/RichTextToolbar'));
const RulerPickerInput = lazy(() => import('../demos/forms/RulerPickerInput'));
const SearchExpand = lazy(() => import('../demos/forms/SearchExpand'));
const SearchHistory = lazy(() => import('../demos/forms/SearchHistory'));
const SearchSuggest = lazy(() => import('../demos/forms/SearchSuggest'));
const SegmentedFormControl = lazy(() => import('../demos/forms/SegmentedFormControl'));
const SelectAllCheckbox = lazy(() => import('../demos/forms/SelectAllCheckbox'));
const SelectDropdown = lazy(() => import('../demos/forms/SelectDropdown'));
const SendCodeButton = lazy(() => import('../demos/forms/SendCodeButton'));
const SliderCaptcha = lazy(() => import('../demos/forms/SliderCaptcha'));
const SliderInput = lazy(() => import('../demos/forms/SliderInput'));
const SortReorderForm = lazy(() => import('../demos/forms/SortReorderForm'));
const SwitchFormItem = lazy(() => import('../demos/forms/SwitchFormItem'));
const TagInput = lazy(() => import('../demos/forms/TagInput'));
const TextareaAutogrow = lazy(() => import('../demos/forms/TextareaAutogrow'));
const TickSliderInput = lazy(() => import('../demos/forms/TickSliderInput'));
const TimePicker = lazy(() => import('../demos/forms/TimePicker'));
const TimeScrubberInput = lazy(() => import('../demos/forms/TimeScrubberInput'));
const TransferListForm = lazy(() => import('../demos/forms/TransferListForm'));
const TypeformStyleForm = lazy(() => import('../demos/forms/TypeformStyleForm'));
const UnderlineFocusInput = lazy(() => import('../demos/forms/UnderlineFocusInput'));
const VoiceInputButton = lazy(() => import('../demos/forms/VoiceInputButton'));
const WeekdayPicker = lazy(() => import('../demos/forms/WeekdayPicker'));
import type { Effect } from '../types';

/** 输入与表单分类的 13 个效果 */
export const effectsForms: Effect[] = [
  {
    id: 'file-upload-card',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '文件上传卡',
    titleEn: 'File Upload Card',
    description: '',
    demoComponent: FileUploadCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'inertia-number',
    componentCategory: '输入与表单',
    interactionType: '物理回弹/惯性',
    titleZh: '数字惯性减速',
    titleEn: 'Inertia Number',
    description: '',
    demoComponent: InertiaNumber,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'password-visibility',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '密码可见切换',
    titleEn: 'Password Visibility',
    description: '',
    demoComponent: PasswordVisibility,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'floating-label',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '浮动标签输入框',
    titleEn: 'Floating Label Input',
    description: '',
    demoComponent: FloatingLabelInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'otp-input',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '验证码输入框',
    titleEn: 'OTP Input',
    description: '',
    demoComponent: OtpInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'search-expand',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '搜索框展开',
    titleEn: 'Search Expand',
    description: '',
    demoComponent: SearchExpand,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'slider-input',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '滑块输入',
    titleEn: 'Slider Input',
    description: '',
    demoComponent: SliderInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'textarea-autogrow',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '自适应文本框',
    titleEn: 'Auto-Grow Textarea',
    description: '',
    demoComponent: TextareaAutogrow,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tag-input',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '标签输入框',
    titleEn: 'Tag Input',
    description: '',
    demoComponent: TagInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'date-picker-popover',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '日期选择气泡',
    titleEn: 'Date Picker Popover',
    description: '',
    demoComponent: DatePickerPopover,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'input-shake-error',
    componentCategory: '输入与表单',
    interactionType: '物理回弹/惯性',
    titleZh: '输入错误抖动',
    titleEn: 'Input Shake Error',
    description: '',
    demoComponent: InputShakeError,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'char-count-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '字符计数输入',
    titleEn: 'Char Count Input',
    description: '',
    demoComponent: CharCountInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'clearable-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '可清空输入框',
    titleEn: 'Clearable Input',
    description: '',
    demoComponent: ClearableInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'select-dropdown',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '下拉选择框',
    titleEn: 'Select Dropdown',
    description: '',
    demoComponent: SelectDropdown,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'radio-group',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '单选按钮组',
    titleEn: 'Radio Group',
    description: '',
    demoComponent: RadioGroup,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'checkbox-group',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '复选框组',
    titleEn: 'Checkbox Group',
    description: '',
    demoComponent: CheckboxGroup,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'date-range-picker',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '日期范围选择',
    titleEn: 'Date Range Picker',
    description: '',
    demoComponent: DateRangePicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'time-picker',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '时间选择器',
    titleEn: 'Time Picker',
    description: '',
    demoComponent: TimePicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'image-upload-preview',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '图片上传预览',
    titleEn: 'Image Upload Preview',
    description: '',
    demoComponent: ImageUploadPreview,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'form-validation',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '表单验证提示',
    titleEn: 'Form Validation',
    description: '',
    demoComponent: FormValidation,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'password-strength',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '密码强度条',
    titleEn: 'Password Strength',
    description: '',
    demoComponent: PasswordStrength,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'search-suggest',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '搜索建议下拉',
    titleEn: 'Search Suggest',
    description: '',
    demoComponent: SearchSuggest,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'autocomplete-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '自动完成输入',
    titleEn: 'Autocomplete Input',
    description: '',
    demoComponent: AutocompleteInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'quantity-stepper',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '数量步进器',
    titleEn: 'Quantity Stepper',
    description: '',
    demoComponent: QuantityStepper,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'switch-form-item',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '开关表单项',
    titleEn: 'Switch Form Item',
    description: '',
    demoComponent: SwitchFormItem,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'multi-select-tags',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '多选标签组',
    titleEn: 'Multi-Select Tags',
    description: '',
    demoComponent: MultiSelectTags,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rating-stars-input',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '星级评分输入',
    titleEn: 'Star Rating Input',
    description: '',
    demoComponent: RatingStarsInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'dual-range-slider',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '双滑块区间选择',
    titleEn: 'Dual Range Slider',
    description: '',
    demoComponent: DualRangeSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'credit-card-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '信用卡号输入',
    titleEn: 'Credit Card Input',
    description: '',
    demoComponent: CreditCardInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'phone-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '电话号码输入',
    titleEn: 'Phone Number Input',
    description: '',
    demoComponent: PhoneInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'email-suffix-suggest',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '邮箱后缀补全',
    titleEn: 'Email Suffix Suggest',
    description: '',
    demoComponent: EmailSuffixSuggest,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'search-history',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '搜索历史记录',
    titleEn: 'Search History',
    description: '',
    demoComponent: SearchHistory,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'amount-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '金额输入框',
    titleEn: 'Amount Input',
    description: '',
    demoComponent: AmountInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'agreement-checkbox',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '协议勾选',
    titleEn: 'Agreement Checkbox',
    description: '',
    demoComponent: AgreementCheckbox,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'select-all-checkbox',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '全选复选框',
    titleEn: 'Select All Checkbox',
    description: '',
    demoComponent: SelectAllCheckbox,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'prefix-suffix-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '前后缀输入框',
    titleEn: 'Prefix Suffix Input',
    description: '',
    demoComponent: PrefixSuffixInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'masked-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '掩码输入框',
    titleEn: 'Masked Input',
    description: '',
    demoComponent: MaskedInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'mention-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '提及输入框',
    titleEn: 'Mention Input',
    description: '',
    demoComponent: MentionInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'voice-input-button',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '语音输入按钮',
    titleEn: 'Voice Input Button',
    description: '',
    demoComponent: VoiceInputButton,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'multi-step-form',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '分步表单',
    titleEn: 'Multi-Step Form',
    description: '',
    demoComponent: MultiStepForm,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'multi-file-upload',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '多文件上传',
    titleEn: 'Multi File Upload',
    description: '',
    demoComponent: MultiFileUpload,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'month-picker',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '月份选择器',
    titleEn: 'Month Picker',
    description: '',
    demoComponent: MonthPicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'marked-slider',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '刻度滑块',
    titleEn: 'Marked Slider',
    description: '',
    demoComponent: MarkedSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'number-keypad',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '数字键盘输入',
    titleEn: 'Number Keypad',
    description: '',
    demoComponent: NumberKeypad,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'address-picker',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '地区选择器',
    titleEn: 'Address Picker',
    description: '',
    demoComponent: AddressPicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rich-text-toolbar',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '富文本工具栏',
    titleEn: 'Rich Text Toolbar',
    description: '',
    demoComponent: RichTextToolbar,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'slider-captcha',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '滑块验证码',
    titleEn: 'Slider Captcha',
    description: '',
    demoComponent: SliderCaptcha,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'send-code-button',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '发送验证码按钮',
    titleEn: 'Send Code Button',
    description: '',
    demoComponent: SendCodeButton,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'weekday-picker',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '星期选择器',
    titleEn: 'Weekday Picker',
    description: '',
    demoComponent: WeekdayPicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'form-fill-progress',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '表单填写进度',
    titleEn: 'Form Fill Progress',
    description: '',
    demoComponent: FormFillProgress,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'underline-focus-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '下划线聚焦输入框',
    titleEn: 'Underline Focus Input',
    description: '',
    demoComponent: UnderlineFocusInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'glow-border-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '辉光边框输入框',
    titleEn: 'Glow Border Input',
    description: '',
    demoComponent: GlowBorderInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'outlined-notch-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '缺口描边输入框',
    titleEn: 'Outlined Notch Input',
    description: '',
    demoComponent: OutlinedNotchInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'color-swatch-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '颜色选择输入框',
    titleEn: 'Color Swatch Input',
    description: '',
    demoComponent: ColorSwatchInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'segmented-form-control',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '分段选择表单',
    titleEn: 'Segmented Form Control',
    description: '',
    demoComponent: SegmentedFormControl,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'inline-edit-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '行内编辑输入框',
    titleEn: 'Inline Edit Input',
    description: '',
    demoComponent: InlineEditInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'autosave-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '自动保存输入框',
    titleEn: 'Autosave Input',
    description: '',
    demoComponent: AutosaveInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'conditional-form-section',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '条件展开表单',
    titleEn: 'Conditional Form Section',
    description: '',
    demoComponent: ConditionalFormSection,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'typeform-style-form',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '问答式表单',
    titleEn: 'Typeform Style Form',
    description: '',
    demoComponent: TypeformStyleForm,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'ruler-picker-input',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '刻度尺选择输入框',
    titleEn: 'Ruler Picker Input',
    description: '',
    demoComponent: RulerPickerInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'time-scrubber-input',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '时间刻度选择输入框',
    titleEn: 'Time Scrubber Input',
    description: '',
    demoComponent: TimeScrubberInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tick-slider-input',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '刻度条滑块输入框',
    titleEn: 'Tick Slider Input',
    description: '',
    demoComponent: TickSliderInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pricing-slider-input',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '定价滑块输入框',
    titleEn: 'Pricing Slider Input',
    description: '',
    demoComponent: PricingSliderInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'elastic-stepper-input',
    componentCategory: '输入与表单',
    interactionType: '物理回弹/惯性',
    titleZh: '弹性步进输入框',
    titleEn: 'Elastic Stepper Input',
    description: '',
    demoComponent: ElasticStepperInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-number-input',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽数字输入框',
    titleEn: 'Drag Number Input',
    description: '',
    demoComponent: DragNumberInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'input-dissolve',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '发送消散输入框',
    titleEn: 'Input Dissolve',
    description: '',
    demoComponent: InputDissolve,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'emoji-picker-input',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '表情选择输入框',
    titleEn: 'Emoji Picker Input',
    description: '',
    demoComponent: EmojiPickerInput,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'recurrence-picker-form',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '重复规则表单',
    titleEn: 'Recurrence Picker Form',
    description: '',
    demoComponent: RecurrencePickerForm,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'transfer-list-form',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '穿梭选择表单',
    titleEn: 'Transfer List Form',
    description: '',
    demoComponent: TransferListForm,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'sort-reorder-form',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽排序表单',
    titleEn: 'Sort Reorder Form',
    description: '',
    demoComponent: SortReorderForm,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
];






