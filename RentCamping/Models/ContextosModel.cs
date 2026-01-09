using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;
using RentCamping;  


namespace RentCamping
{
    public class Contexto : DbContext
    {
        //Constructor - Conexión de Base De Datos
        public Contexto(DbContextOptions<Contexto> options) : base(options)
        {
        }
        //Entidades - Modelos de Datos de equiposBD
        public DbSet<AccesoriosModel> Accesorios { get; set; }
        public DbSet<AlquilerModel> Alquiler { get; set; }
        public DbSet<ClienteModel> Clientes { get; set; }
        public DbSet<DetalleAccesorioModel> DetalleAccesorio { get; set; }
        public DbSet<DetalleAlquilerModel> DetalleAlquiler { get; set; }
    }
}