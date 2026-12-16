import {useState} from "react";

export default function AddProduct() {
    const [status, setStatus] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')

    function handleSubmit(e) {
        e.preventDefault();
        setStatus(true)
        setErrorMessage('')

        const form = e.currentTarget
        const formData = new FormData(form)
        const payload = Object.fromEntries(formData.entries())

        fetch('http://127.0.0.1:8000/api/v1/products', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload),
        }).then((res) => {
            if (!res.ok) {
                throw new Error(`Error: ${res.status}`)
            }
            form.reset()
        }).catch((err) => {
            setErrorMessage(err.message)
        }).finally(()=> { setStatus(false) })

    }

    return (<>

        <div className="container py-5">
            <div className="card product-form-card mx-auto">
                <div className="product-form-header">
                    <h4>Add New Product</h4>
                    <p>Enter the details of your new product.</p>
                </div>

                <div className="card-body p-4">

                    <form id="productForm" onSubmit={handleSubmit}>


                        <div className="mb-4">
                            <label htmlFor="title" className="form-label">
                                Product Title <span className="text-danger">*</span>
                            </label>
                            <input type="text"
                                   className="form-control"
                                   id="title"
                                   name="title"
                                   placeholder="e.g. Wireless Headphones"
                                   required/>
                        </div>


                        <div className="mb-4">
                            <label htmlFor="category" className="form-label">
                                Category <span className="text-danger">*</span>
                            </label>
                            <select className="form-select"
                                    id="category"
                                    name="category"
                                    required>
                                <option value="" selected disabled>
                                    Select a category
                                </option>
                                <option value="electronics">Electronics</option>
                                <option value="food">Food & Beverages</option>
                                <option value="fashion">Fashion</option>
                                <option value="accessories">Accessories</option>
                                <option value="general">General</option>
                            </select>
                        </div>


                        <div className="row g-3 mb-4">


                            <div className="col-md-6">
                                <label htmlFor="cost" className="form-label">
                                    Cost Price <span className="text-danger">*</span>
                                </label>

                                <div className="input-group">
                                    <span className="input-group-text">KSh</span>
                                    <input type="number"
                                           className="form-control"
                                           id="cost"
                                           name="cost"
                                           placeholder="0.00"
                                           min="0"
                                           step="0.01"
                                           required/>
                                </div>

                                <div className="form-text">
                                    Product buying price
                                </div>
                            </div>


                            <div className="col-md-6">
                                <label htmlFor="price" className="form-label">
                                    Selling Price <span className="text-danger">*</span>
                                </label>

                                <div className="input-group">
                                    <span className="input-group-text">KSh</span>
                                    <input type="number"
                                           className="form-control"
                                           id="price"
                                           name="price"
                                           placeholder="0.00"
                                           min="0"
                                           step="0.01"
                                           required/>
                                </div>

                                <div className="form-text">
                                    Product retail price
                                </div>
                            </div>

                        </div>


                        <div className="mb-4">
                            <label htmlFor="description" className="form-label">
                                Description
                            </label>
                            <textarea className="form-control"
                                      id="description"
                                      name="description"
                                      rows="4"
                                      placeholder="Write a brief description of the product..."></textarea>

                            <div className="form-text">
                                Provide additional information about this product.
                            </div>
                        </div>


                        <div className="d-flex justify-content-end gap-2 pt-4 border-top">
                            <button type="reset" className="btn btn-cancel">
                                Cancel
                            </button>

                            <button type="submit" className="btn btn-save" disabled={status}>
                                + Save Product
                            </button>
                        </div>

                    </form>
                    {status && <p className="text-center text-info">Loading ....</p>}
                </div>
            </div>
        </div>

    </>)
}