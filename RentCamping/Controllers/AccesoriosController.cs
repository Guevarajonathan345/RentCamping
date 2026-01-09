using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using RentCamping;

namespace RentCamping.AccesoriosController
{
    [ApiController]
    [Route("[controller]")]
    public class AccesoriosController : ControllerBase
    {
        private readonly Contexto _contexto;
        public AccesoriosController(Contexto miContexto)
        {
            this._contexto = miContexto;
        }

        [HttpGet]
        [Route("api/ListaAccesorios")]
        public IEnumerable<AccesoriosModel> GetAccesoriosModels()
        {
            IEnumerable<AccesoriosModel> listadoAccesorios = _contexto.Accesorios;
            return listadoAccesorios;
        }

        [HttpGet]
        [Route("api/Listado")]
        public IActionResult Get()
        {
            IEnumerable<AccesoriosModel> Busqueda = from E in _contexto.Accesorios select E;

            if (Busqueda.Count() > 0)
            {
                return Ok(Busqueda);
            }
            return NotFound();
        }

        [HttpGet]
        [Route("api/BusquedaID")]
        public IActionResult getID(int ID)
        {
            AccesoriosModel Id = (from E in _contexto.Accesorios where E.idAccesorio == ID select E).FirstOrDefault();
            if (Id != null)
            {
                return Ok(Id);
            }
            return NotFound();
        }

        [HttpPost]
        [Route("api/Insertar")]
        public IActionResult postGuardar([FromBody] AccesoriosModel Nuevo)
        {
            try
            {
                IEnumerable<AccesoriosModel> Insertar = from E in _contexto.Accesorios where E.idAccesorio == Nuevo.idAccesorio select E;

                if (Insertar.Count() == 0)
                {
                    _contexto.Accesorios.Add(Nuevo);
                    _contexto.SaveChanges();
                    return Ok(Nuevo);
                }
                return Ok(Insertar);
            }
            catch (Exception EX)
            {
                return BadRequest();
            }
        }

        [HttpPut]
        [Route("api/Editar")]
        public IActionResult postModificar([FromBody] AccesoriosModel Modificar)
        {
            AccesoriosModel Disponible = (from E in _contexto.Accesorios where E.idAccesorio == Modificar.idAccesorio select E).FirstOrDefault();
            if (Disponible is null)
            {
                return NotFound();
            }

            Disponible.idAccesorio = Modificar.idAccesorio;
            Disponible.Nombre = Modificar.Nombre;
            Disponible.Stock = Modificar.Stock;
            Disponible.Descripcion = Modificar.Descripcion;

            _contexto.Entry(Disponible).State = EntityState.Modified;
            _contexto.SaveChanges();

            return Ok(Disponible);
        }
    }
}