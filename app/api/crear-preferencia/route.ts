import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { carrito } = await request.json();

    const items = carrito.map((producto: any) => ({
      title: producto.nombre,
      quantity: 1,
      unit_price: Number(
        producto.precioOferta
          ? producto.precioOferta.replace("$", "").replace(".", "")
          : producto.precio.replace("$", "").replace(".", "")
      ),
      currency_id: "ARS",
    }));

    const respuesta = await fetch(
      "https://api.mercadopago.com/checkout/preferences",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.MERCADOPAGO_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items,
          back_urls: {
           success: "http://localhost:3000/success",
           failure: "http://localhost:3000/failure",
           pending: "http://localhost:3000/pending",
          },
        
        }),
      }
    );

    const data = await respuesta.json();

    console.log(data);

    return NextResponse.json({
      init_point: data.init_point,
      error: data.error,
      message: data.message,
    });
  } catch (error) {
    console.error("ERROR MERCADO PAGO:", error);

    return NextResponse.json(
      { error: "Error al crear la preferencia" },
      { status: 500 }
    );
  }
}