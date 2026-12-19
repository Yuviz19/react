import { useState } from "react";
import { Input } from "./components";
import useCurrencyInfo from "./hooks/currencyInfo"; // custome hook

export default function App() {
  const [amount, setAmount] = useState(0); // user given number
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0); // answer generated

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    let target = to;
    setTo(from);
    setFrom(target);
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  }

  return (
    <div>
      <div>
        <div>
          <form onSubmit={(e) => {
            e.preventDefault()
            convert()
          }}>
            <div>
              <Input label="From" amount={amount} setAmount={setAmount} currencyOptions={options} setCurrancy={useCurrencyInfo} setAmount={setAmount}  />
            </div>
            <div></div>
          </form>
        </div>
      </div>
    </div>
  )
}
