const MatchTabItem = props => {
  const {tabDetails, clickTabItem} = props
  const {tabId, displayText} = tabDetails

  const onClickTabItem = () => {
    clickTabItem(tabId)
  }

  return (
    <li>
      <button type="button" onClick={onClickTabItem}>
        {displayText}
      </button>
    </li>
  )
}
export default MatchTabItem
