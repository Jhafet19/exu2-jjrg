package adj.server.operations.modules.test;

import adj.server.operations.utils.APIResponse;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
 @RequestMapping("/test")
@CrossOrigin(origins = "*")
@AllArgsConstructor
public class SumarController {

    private final  SumarService service;

    @PostMapping("")
    public ResponseEntity<APIResponse> sumar(@RequestBody SumarDTO dto){
        int res= service.sumar(dto.getNum1(),dto.getNum2());
        return  new ResponseEntity<>(new APIResponse("Resultado de la suma", res), HttpStatus.OK);

    }

}
