using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using RentCamping;

namespace RentCamping
{
    public class DetalleAlquilerModel
    {
        [Key]
        public int idCliente { get; set; }
        public int idAlquiler {get; set;}
        public DateTime FechaPrestamo { get; set; }
        public DateTime FechaRetorno { get; set; }
    }
}