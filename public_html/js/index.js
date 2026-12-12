/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
var jpdbBaseUrl = "https://api.login2explore.com:5577";
var jpdbIRL = "/api/irl";
var jpdbIML = "/api/iml";
var stdDbName = "SCHOOL-DB";
var stdRelationName = "STUDENT-TABLE";
var connToken = "90933351|-31949157329488882|90902631";

$(document).ready(function() {
    $('#Roll_No').focus();
});

function saveRecNo2LS(jsonObj) {
    var lvData = JSON.parse(jsonObj.data);
    localStorage.setItem('recno', lvData.rec_no);
}

function getRollNoAsJsonObj() {

    var Roll_No = $('#Roll_No').val();

    var jsonStr = {
        Roll_No: Roll_No
    };

    return JSON.stringify(jsonStr);
}

function fillData(jsonObj) {
    saveRecNo2LS(jsonObj);
    var data = JSON.parse(jsonObj.data).record;
    $('#Roll_No').val(data.Roll_No);
    $('#Full_Name').val(data.Full_Name);
    $('#Class').val(data.Class);
    $('#Birth_Date').val(data.Birth_Date);
    $('#Address').val(data.Address);
    $('#Enrollment_Date').val(data.Enrollment_Date);
}

function resetForm() {
    $('#Roll_No').val("");
    $('#Full_Name').val("");
    $('#Class').val("");
    $('#Birth_Date').val("");
    $('#Address').val("");
    $('#Enrollment_Date').val("");
    $('#Roll_No').prop('disabled', false);
    $('#save').prop('disabled', true);
    $('#change').prop('disabled', true);
    $('#reset').prop('disabled', true);
    $('#Roll_No').focus();
}

function validateData() {
    var Roll_No, Full_Name, Class, Birth_Date, Address, Enrollment_Date;
    Roll_No = $('#Roll_No').val();
    Full_Name = $('#Full_Name').val();
    Class = $('#Class').val();
    Birth_Date = $('#Birth_Date').val();
    Address = $('#Address').val();
    Enrollment_Date = $('#Enrollment_Date').val();

    if (Roll_No === "") {
        alert("Roll No is missing");
        $("#Roll_No").focus();
        return "";
    }
    if (Full_Name === "") {
        alert("Full Name is missing");
        $("#Full_Name").focus();
        return "";
    }
    if (Class === "") {
        alert("Class is missing");
        $("#Class").focus();
        return "";
    }
    if (Birth_Date === "") {
        alert("Birth Date is missing");
        $("#Birth_Date").focus();
        return "";
    }
    if (Address === "") {
        alert("Address is missing");
        $("#Address").focus();
        return "";
    }
    if (Enrollment_Date === "") {
        alert("Enrollment Date is missing");
        $("#Enrollment_Date").focus();
        return "";
    }
    var jsonStrObj = {
        Roll_No: Roll_No,
        Full_Name: Full_Name,
        Class: Class,
        Birth_Date: Birth_Date,
        Address: Address,
        Enrollment_Date: Enrollment_Date
    };
    return JSON.stringify(jsonStrObj);
}


function getStd() {

    var stdRollNoJsonObj = getRollNoAsJsonObj();

    if ($("#Roll_No").val().trim() === "") {
        return;
    }

    var getRequest = createGET_BY_KEYRequest(
        connToken,
        stdDbName,
        stdRelationName,
        stdRollNoJsonObj
    );

    jQuery.ajaxSetup({async: false});

    var resJsonObj = executeCommandAtGivenBaseUrl(
        getRequest,
        jpdbBaseUrl,
        jpdbIRL
    );

    jQuery.ajaxSetup({async: true});

    if (resJsonObj.status === 400) {

        // New student
        $("#save").prop("disabled", false);
        $("#reset").prop("disabled", false);

        $("#Full_Name").focus();

    } 
    else if (resJsonObj.status === 200) {

        // Existing student
        $("#Roll_No").prop("disabled", true);

        fillData(resJsonObj);

        $("#change").prop("disabled", false);
        $("#reset").prop("disabled", false);

        $("#Full_Name").focus();

    }
}



function saveData() {

    var jsonStrObj = validateData();
    if (jsonStrObj === "") {
        return "";
    }
    var putRequest = createPUTRequest(connToken,
            jsonStrObj, stdDbName, stdRelationName);

    alert(putRequest);
    jQuery.ajaxSetup({async: false});
    var resJsonObj = executeCommandAtGivenBaseUrl(putRequest, jpdbBaseUrl, jpdbIML);
    jQuery.ajaxSetup({async: true});
    resetForm();
    $("#Roll_No").focus();
}

function changeData(){
    $("#change").prop("disabled", true);
    jsonChg = validateData();
    var updateRequest = createUPDATERecordRequest(connToken, jsonChg, stdDbName, stdRelationName, localStorage.getItem('recno'));
    jQuery.ajaxSetup({async: false});
    var resJsonObj = executeCommandAtGivenBaseUrl(updateRequest, jpdbBaseUrl, jpdbIML);
    jQuery.ajaxSetup({async: true});
    console.log(resJsonObj);
    resetForm();
    $('#Roll_No').focus();
}
