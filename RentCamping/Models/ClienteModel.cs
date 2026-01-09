using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using RentCamping;

namespace RentCamping
{
    public class ClienteModel
    {
        [Key]
        public int idCliente { get; set; }
        public char Nombre { get; set; }
        public char Apellido { get; set; }
        public int DUI { get; set; }
        public char Direccion { get; set; }
        public int Telefono { get; set; }
    }
}