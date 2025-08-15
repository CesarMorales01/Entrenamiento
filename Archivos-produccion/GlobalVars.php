<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use stdClass;

class GlobalVars extends Model
{
    use HasFactory;

    public $globalVars;

    function __construct()
    {
        $this->globalVars = new stdClass();
        $this->globalVars->urlRoot = "http://entrenamiento.tucasabonita.site/";
        $this->globalVars->myUrl="http://entrenamiento.tucasabonita.site/";

       $this->globalVars->dirImagenes = "/home/u629086351/domains/tucasabonita.site/public_html/entrenamiento/public/Images/";

       $this->globalVars->urlImagenes="http://entrenamiento.tucasabonita.site/Images/Products/";
    }


    public function getGlobalVars()
    {
        return $this->globalVars;
    }
}