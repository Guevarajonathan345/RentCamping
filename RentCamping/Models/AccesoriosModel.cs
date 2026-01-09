using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using RentCamping;

namespace RentCamping
{
    public class AccesoriosModel
    {
        [Key]
        public int idAccesorio { get; set; }
        public string Nombre { get; set; }
        public int Stock { get; set; }        
        public string Descripcion { get; set; }
    }
}
