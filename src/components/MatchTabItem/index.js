import './index.css'

const MatchTabItem = props => {
  const {tabDetails, clickTabItem, isActive} = props
  const {tabId, displayText} = tabDetails

  const onClickTabItem = () => {
    clickTabItem(tabId)
  }

  const activeClassName = isActive ? 'active' : ''

  return (
    <li className="tab-item">
      <button
        type="button"
        onClick={onClickTabItem}
        className={`tab-btn ${activeClassName}`}
      >
        {displayText}
      </button>
    </li>
  )
}
export default MatchTabItem
