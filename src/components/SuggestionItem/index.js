import './index.css'

const SuggestionItem = props => {
  const {suggestion, updateSearchInput} = props

  const onClickArrow = () => {
    updateSearchInput(suggestion)
  }

  return (
    <li className="suggestion-item">
      <p className="suggestion-text">{suggestion}</p>
      <img
        src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
        alt="arrow"
        className="arrow"
        onClick={onClickArrow}
      />
    </li>
  )
}

export default SuggestionItem
