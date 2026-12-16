export  default function Product({data}) {
    return (<div className="col-sm-3 mb-4">
              <div className="card product-card">

            <div className="product-image-wrapper">
                <img src="https://placehold.co/400x300"
                     className="card-img-top product-image"
                     alt="Wireless Headphones"/>
            </div>

            <div className="card-body">

                <span className="product-category">
                    {data.category}
                </span>

                <h5 className="product-name">
                    {data.title}
                </h5>

                <div className="product-price">
                    KSh {data.price}
                </div>

            </div>

        </div>
           </div>)
}

// COMPLETING APP + M-PESA

// PROJECT -- Google Form -- React + Django | Django