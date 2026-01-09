using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using RentCamping;

namespace RentCamping
{
    public class AlquilerModel
    {
        [Key]
        public int idAlquiler { get; set; }
        public string idAccesorio { get; set; }
        public Double Precio { get; set; }
        public string FormaDePago { get; set; }
    }
}