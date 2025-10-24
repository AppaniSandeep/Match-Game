import './index.css'

const ImageItem = props => {
  const {imageDetails, clickImage} = props
  const {id, thumbnailUrl} = imageDetails

  const onClickImage = () => {
    clickImage(id)
  }

  return (
    <li className="thumbnail-item">
      <button type="button" onClick={onClickImage} className="btn">
        <img src={thumbnailUrl} alt="thumbnail" className="thumbnail" />
      </button>
    </li>
  )
}
export default ImageItem
