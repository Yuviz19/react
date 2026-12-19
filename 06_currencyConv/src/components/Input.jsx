import { useId } from "react"

export default function Input(props) {
  const amountId = useId();
  return (
    <>
      <div>
        <div>
          <label htmlFor={ amountId }">{ props.label }</label>
          <input
            id={amountId}
            type="number"
            placeholder="Amount"
            value={props.amount}
            onChange={(e) => {props.setAmount && props.setAmount(Number(e.target.value))}}
          />
        </div>
        <div>
          <p>Currency Type:</p>
          <select
            name=""
            id=""
            value={props.setCurrancy}
            onChange={(e) => {props.setCurrancy && props.setCurrency(e.target.value)}}
          >
            {props.currencyOptions.map((c) => <options value={c} key={c}>{ c }</options>)}
          </select>
        </div>
      </div>
    </>
  )
}

// stuff from parent ->
// label
// amount
// setAmount
// setCurrency
// currencyOptions = []
// defaultCurrency = "usd"
