export default function ProductItem({ product, onEdit, onDelete }) {
  return (
    <div className="productCard">
      <div className="productCard__head">
        <span className="productCard__category">{product.category}</span>
        <span className="productCard__stock">в наличии: {product.stock}</span>
      </div>
      <h3 className="productCard__title">{product.name}</h3>
      <p className="productCard__desc">{product.description}</p>
      <div className="productCard__footer">
        <span className="productCard__price">{product.price} ₽</span>
        <div className="productCard__actions">
          <button className="btn" onClick={() => onEdit(product)}>Изменить</button>
          <button className="btn btn--danger" onClick={() => onDelete(product.id)}>Удалить</button>
        </div>
      </div>
    </div>
  );
}
