using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using RentCamping;

namespace RentCamping.DetalleAccesorioController
{
    [ApiController]
    [Route("[controller]")]
    public class DetalleAccesorioController : ControllerBase
    {
        private readonly Contexto _contexto;
        public DetalleAccesorioController(Contexto miContexto)
        {
            this._contexto = miContexto;
        }

        [HttpGet]
        [Route("api/detalleAccesorio")]
        public IActionResult getListadoDetalleAccesorio()
        {
            var listadoDetalleAccesorio = (from DetalleAccesorioModel in _contexto.DetalleAccesorio
                                join Accesorio in _contexto.Accesorios on DetalleAccesorioModel.idAccesorio equals Accesorio.idAccesorio
                                select new
                                {
                                    Accesorio.Nombre,
                                    DetalleAccesorioModel.Cantidad,
                                    DetalleAccesorioModel.Precio
                                });
            if (listadoDetalleAccesorio.Count() > 0)
            {
                return Ok(listadoDetalleAccesorio);
            }
            else
            {
                return NotFound();
            }
        }
    }
}