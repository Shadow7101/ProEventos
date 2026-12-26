using System;
using System.Collections.Generic;
using System.Text;

namespace ProEvents.Tests.Me;

public class JuntaTudo
{
    [Fact]
    public void Teste()
    {
        var texto = new StringBuilder();
        texto.AppendLine(ObterTexto(@"D:\Repositorios\ZURICH-COFFEEBREAK\Back\03-Domain\CoffeeBreak.Domain\Model\Entities\Generic"));
        texto.AppendLine(ObterTexto(@"D:\Repositorios\ZURICH-COFFEEBREAK\Back\03-Domain\CoffeeBreak.Domain\Model\Entities\Menu"));
        texto.AppendLine(ObterTexto(@"D:\Repositorios\ZURICH-COFFEEBREAK\Back\03-Domain\CoffeeBreak.Domain\Model\Entities\Security"));
        texto.AppendLine(ObterTexto(@"D:\Repositorios\ZURICH-COFFEEBREAK\Back\03-Domain\CoffeeBreak.Domain\Model\Seed"));

        var desktop = Environment.GetFolderPath(Environment.SpecialFolder.Desktop);
        var arquivoSaida = Path.Combine(desktop, $"temp{Guid.NewGuid()}.cs");

        //gravando arquivo de texto no desktop
        File.WriteAllText(arquivoSaida, texto.ToString(), Encoding.UTF8);
    }
    private string ObterTexto(string pastaDeOrigem)
    {
        var arquivoSaida = Path.Combine(@"C:\Temp", $"temp{Guid.NewGuid()}.cs");

        // Buscar todos os arquivos TXT da pasta
        string[] arquivos = Directory.GetFiles(pastaDeOrigem, "*.cs")
            .Where(a => !string.Equals(
                Path.GetFullPath(a),
                Path.GetFullPath(arquivoSaida),
                StringComparison.OrdinalIgnoreCase))
            .OrderBy(a => a)
            .ToArray();

        // Criar o arquivo unificado
        using (StreamWriter escritor = new StreamWriter(
            arquivoSaida, false, Encoding.UTF8))
        {
            foreach (string arquivo in arquivos)
            {
                // Ler o conteúdo de cada arquivo
                string conteudo = File.ReadAllText(arquivo, Encoding.UTF8);
                // Escrever no arquivo final
                escritor.WriteLine(conteudo);
            }
        }


        return File.ReadAllText(arquivoSaida);
    }
}
