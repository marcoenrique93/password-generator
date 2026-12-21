//COMPONENT
export default function PassGen(root: HTMLElement) {
  const { generatePasswords } = usePassGenOutput(
    root.querySelector<HTMLElement>("[data-password-1]")!,
    root.querySelector<HTMLElement>("[data-password-2]")!,
  );

  usePassGenForm(
    root.querySelector<HTMLFormElement>("[data-form]")!,
    generatePasswords,
  );
}

//TYPES
type Config = {
  length: number;
  useNumbers: boolean;
  useSymbols: boolean;
};

//CONSTANTS
const letters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
] as const;

const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

const symbols = [
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
] as const;

//HOOKS
function usePassGenOutput(password1El: HTMLElement, password2El: HTMLElement) {
  password1El.addEventListener("click", copyToClipboard);
  password2El.addEventListener("click", copyToClipboard);

  function generatePasswords(config: Config) {
    const password1 = generatePassword(config);
    const password2 = generatePassword(config);

    password1El.textContent = password1;
    password2El.textContent = password2;
  }

  async function copyToClipboard(e: MouseEvent) {
    if (!(e.target instanceof HTMLElement)) return;

    await navigator.clipboard.writeText(e.target.textContent);
  }

  return { generatePasswords };
}
function usePassGenForm(
  formEl: HTMLFormElement,
  onSubmit: (config: Config) => void,
) {
  formEl.addEventListener("submit", handleFormSubmit);

  function handleFormSubmit(e: SubmitEvent) {
    e.preventDefault();

    if (!(e.target instanceof HTMLFormElement)) return;

    const formData = new FormData(e.target);

    const config: Config = buildConfig(formData);

    onSubmit(config);
  }
}

//FUNCTIONS
function generatePassword(config: Config, rnd = Math.random) {
  const chars = buildCharPool(config);

  let result = "";

  for (let i = 0; i < config.length; i++) {
    result += chars[Math.floor(rnd() * chars.length)];
  }

  return result;
}

function buildCharPool(config: Config) {
  const chars: string[] = [...letters];

  if (config.useNumbers) {
    chars.push(...numbers);
  }

  if (config.useSymbols) {
    chars.push(...symbols);
  }

  return chars;
}

function buildConfig(formData: FormData): Config {
  return {
    length: Number(formData.get("length")),
    useNumbers: Boolean(formData.get("use-numbers")),
    useSymbols: Boolean(formData.get("use-symbols")),
  };
}

export {
  buildConfig,
  buildCharPool,
  letters,
  numbers,
  symbols,
  generatePassword,
};
