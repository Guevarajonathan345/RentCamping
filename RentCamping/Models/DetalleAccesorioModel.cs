using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using RentCamping;

namespace RentCamping
{
    public class DetalleAccesorioModel
    {
        [Key]
        public int idAccesorio { get; set; }
        public int Cantidad { get; set; }
        public char EstadoAccesorio { get; set; }
        public int Precio { get; set; }
    }
}