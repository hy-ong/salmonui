// Kannada text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'ನಕಲಿಸಿ',
  copied: 'ನಕಲಿಸಲಾಗಿದೆ',
  expand: 'ವಿಸ್ತರಿಸಿ',
  collapse: 'ಕುಗ್ಗಿಸಿ',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ಗಾತ್ರ ಬದಲಿಸಿ',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ಫಲಕ',
  instructions: 'ಫಲಕವನ್ನು ಎತ್ತಿಕೊಳ್ಳಲು Enter ಅಥವಾ Space ಒತ್ತಿ. ಸರಿಸಲು ಬಾಣದ ಕೀಗಳನ್ನು, ಗಾತ್ರ ಬದಲಿಸಲು Shift ಜೊತೆಗೆ ಬಾಣದ ಕೀಗಳನ್ನು, ಬಿಡಲು Enter ಅಥವಾ Space, ರದ್ದುಮಾಡಲು Escape ಬಳಸಿ.',
  grabbed: 'ಎತ್ತಿಕೊಳ್ಳಲಾಗಿದೆ: {label}. ಸಾಲು {row}, ಕಾಲಮ್ {column}.',
  moved: 'ಸರಿಸಲಾಗಿದೆ: {label}. ಸಾಲು {row}, ಕಾಲಮ್ {column}.',
  resized: 'ಗಾತ್ರ ಬದಲಿಸಲಾಗಿದೆ: {label}. {width} × {height}.',
  dropped: 'ಬಿಡಲಾಗಿದೆ: {label}. ಸಾಲು {row}, ಕಾಲಮ್ {column}.',
  cancelled: 'ಮೂಲ ಸ್ಥಾನಕ್ಕೆ ಮರಳಿಸಲಾಗಿದೆ: {label}. ಸಾಲು {row}, ಕಾಲಮ್ {column}.',
});
