const ImageItem = props => {
  const {imageDetails, clickImage} = props
  const {id, thumbnailUrl, category} = imageDetails

  const onClickImage = () => {
    clickImage(id)
  }

  return (
    <li>
      <button type="button" onClick={onClickImage}>
        <img src={thumbnailUrl} alt="thumbnail" />
      </button>
    </li>
  )
}
export default ImageItem
