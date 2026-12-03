// Validiert eine XML-Datei gegen ein XSD und gibt alle Fehler aus (nicht nur den ersten).
//   java ValidateXsd.java <schema.xsd> <datei.xml>      (Java 11+, Single-File-Start ohne Kompilieren)
// Wird von mapping/tools/export-prototyp.mjs im Onkostar-Container aufgerufen (dort ist Java vorhanden).
import java.io.File;
import java.util.ArrayList;
import java.util.List;
import javax.xml.XMLConstants;
import javax.xml.transform.stream.StreamSource;
import javax.xml.validation.SchemaFactory;
import javax.xml.validation.Validator;
import org.xml.sax.ErrorHandler;
import org.xml.sax.SAXParseException;

public class ValidateXsd {
  public static void main(String[] args) throws Exception {
    SchemaFactory sf = SchemaFactory.newInstance(XMLConstants.W3C_XML_SCHEMA_NS_URI);
    Validator v = sf.newSchema(new File(args[0])).newValidator();
    List<String> fehler = new ArrayList<>();
    v.setErrorHandler(new ErrorHandler() {
      public void warning(SAXParseException e) { fehler.add("WARNUNG Zeile " + e.getLineNumber() + ": " + e.getMessage()); }
      public void error(SAXParseException e) { fehler.add("FEHLER Zeile " + e.getLineNumber() + ": " + e.getMessage()); }
      public void fatalError(SAXParseException e) { fehler.add("FATAL Zeile " + e.getLineNumber() + ": " + e.getMessage()); }
    });
    v.validate(new StreamSource(new File(args[1])));
    fehler.forEach(System.out::println);
    System.out.println(fehler.isEmpty() ? "GUELTIG" : "UNGUELTIG (" + fehler.size() + " Meldungen)");
    System.exit(fehler.isEmpty() ? 0 : 1);
  }
}
